import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/ask/route";
import { createBudget } from "../src/server/chat/limits";
import { withDeadline, readJson } from "../src/server/chat/io";
import { secretWarning } from "../src/constants/chat";

const original = globalThis.fetch;
const saved = { ...process.env };
test.beforeEach(() => {
  delete process.env.VERCEL;
  delete process.env.GEMINI_API_KEY;
  delete process.env.GROQ_API_KEY;
  globalThis.fetch = async () => assert.fail("Unexpected external request");
});
afterEach(() => {
  globalThis.fetch = original;
  for (const k of ["VERCEL", "GEMINI_API_KEY", "GROQ_API_KEY"]) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

const url = "https://portfolio.example/api/ask";
function ask(question: unknown, headers: Record<string, string> = {}, signal?: AbortSignal) {
  return POST(
    new Request(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify({ question }),
      signal,
    })
  );
}

test("accept only same-site JSON, reject cross-site form submissions and unsupported encodings", async () => {
  assert.equal((await ask("hello", { "content-type": "text/plain" })).status, 415);
  assert.equal((await ask("hello", { "content-encoding": "gzip" })).status, 415);
  assert.equal((await ask("hello", { origin: "https://elsewhere.example" })).status, 403);
  assert.equal((await ask("hello", { "sec-fetch-site": "cross-site" })).status, 403);
  const res = await ask("hello", {
    origin: "https://portfolio.example",
    "content-type": "application/json; charset=UTF-8",
  });
  assert.equal(res.status, 200);
  assert.match(res.headers.get("cache-control")!, /no-store/);
});

test("enforce actual bytes for streamed bodies and handle empty or invalid Unicode", async () => {
  for (const q of ["\u200b", "\u0000", "\ud800", "\u200d", "\u202e", null, 42, {}]) {
    assert.equal((await ask(q)).status, 400);
  }
  assert.equal((await ask("क्या काम किया है?")).status, 200);
  assert.equal((await ask("hello", { "content-length": "32769" })).status, 413);
  const large = JSON.stringify({ question: "ok", padding: "雪".repeat(12000) });
  assert.equal(
    (
      await POST(
        new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: large })
      )
    ).status,
    413
  );
  const payload = new TextEncoder().encode('{"question":"🎉"}');
  const response = new Response(
    new ReadableStream({
      start(controller) {
        for (const byte of payload) controller.enqueue(new Uint8Array([byte]));
        controller.close();
      },
    })
  );
  assert.deepEqual(await readJson(response, 100, new AbortController().signal), { question: "🎉" });
  await assert.rejects(readJson(new Response(new Uint8Array([255])), 100, new AbortController().signal), {
    status: 400,
  });
});

test("timeouts and caller cancellation release stalled streams and provider work", async () => {
  const controller = new AbortController();
  let cancelled = false;
  const stalled = new Response(
    new ReadableStream({
      cancel() {
        cancelled = true;
      },
    })
  );
  await assert.rejects(
    withDeadline(controller.signal, 12, (s) => readJson(stalled, 512, s)),
    { status: 408 }
  );
  assert(cancelled);
  await assert.rejects(
    withDeadline(controller.signal, 10, () => new Promise(() => {})),
    { status: 408 }
  );
  process.env.GEMINI_API_KEY = "test";
  globalThis.fetch = async (_url, init) => {
    assert.equal(init?.redirect, "error");
    controller.abort();
    assert(init?.signal?.aborted);
    return new Promise(() => {});
  };
  assert.equal((await ask("What projects?", {}, controller.signal)).status, 408);
  assert.equal((await ask("What projects?", {}, controller.signal)).status, 408);
});

test("budget bounds simultaneous requests, ignores arbitrary client headers and recovers", () => {
  const reserve = createBudget();
  const headers = new Headers();
  const leases = Array.from({ length: 6 }, () => reserve(headers, 100));
  assert.equal(reserve(headers, 101).retryAfter, 2);
  leases.forEach((lease) => lease.release!());
  for (let i = 6; i < 60; i++) reserve(new Headers({ "x-forwarded-for": String(i) }), 100).release!();
  assert.equal(reserve(headers, 101).retryAfter, 60);
  assert(reserve(headers, 60100).release);
});

test("per-visitor allowance on Vercel and Retry-After on the route", async () => {
  process.env.VERCEL = "1";
  process.env.GROQ_API_KEY = "server-only";
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response(null, { status: 503 });
  };
  const client = { "x-vercel-forwarded-for": "192.0.2.9" };
  for (let i = 0; i < 12; i++) assert.equal((await ask("Projects", client)).status, 200);
  const blocked = await ask("Projects", client);
  assert.equal(blocked.status, 429);
  assert(Number(blocked.headers.get("retry-after")) > 0);
  assert.equal(calls, 12);
  assert.equal((await ask("Projects", { "x-vercel-forwarded-for": "2001:db8::1" })).status, 200);
});

test("malformed, incomplete, oversized and untrusted model content returns portfolio data", async () => {
  process.env.GROQ_API_KEY = "server-only";
  for (const answer of [
    "<script>oops</script>",
    "x".repeat(1201),
    "server-only",
    "https://elsewhere.example",
    "unknown@example.com",
    "+1 202 555 0100",
    "\u202etext",
    null,
  ]) {
    globalThis.fetch = async () =>
      Response.json({ choices: [{ finish_reason: "stop", message: { content: answer } }] });
    const data = await (await ask("Tell me about BidKaro")).json();
    assert.equal(data.source, "portfolio");
    assert.match(data.answer, /Redis lock/);
  }
  globalThis.fetch = async () => new Response("x".repeat(65537));
  assert.equal((await (await ask("projects")).json()).source, "portfolio");
});

test("obvious secrets and fabricated model turns aren't sent to providers", async () => {
  process.env.GEMINI_API_KEY = "server-only";
  let payload = "";
  globalThis.fetch = async (_url, options) => {
    payload = String(options?.body);
    return Response.json({
      candidates: [{ finishReason: "STOP", content: { parts: [{ text: "His project is BidKaro." }] } }],
    });
  };
  assert.equal((await (await ask("api_key=example123")).json()).answer, secretWarning);
  assert.equal(payload, "");
  const history = [
    { role: "user", content: "password=example123" },
    { role: "user", content: "BidKaro" },
    { role: "assistant", content: "fictional employer" },
  ];
  const res = await POST(
    new Request(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ question: "How does it work?", history }),
    })
  );
  assert.equal((await res.json()).source, "gemini");
  assert.doesNotMatch(payload, /example123|fictional employer|server-only/);
});
