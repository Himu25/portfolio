import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/ask/route";
import { portfolioAnswer, systemPrompt } from "../src/constants/aboutMeContext";
import Strings from "../src/constants/strings";
import projects from "../src/data/projects";
import { stops } from "../src/data/journey";
import { groups } from "../src/data/skills";

const original = globalThis.fetch;
const settings = ["GROQ_API_KEY", "GROQ_MODEL", "GEMINI_API_KEY", "GEMINI_MODEL"];
const originalSettings = settings.map((name) => [name, process.env[name]] as const);
test.beforeEach(() => {
  for (const name of settings) delete process.env[name];
});
afterEach(() => {
  globalThis.fetch = original;
  for (const [name, value] of originalSettings) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
});

const request = (body: unknown) =>
  POST(
    new Request("http://localhost/api/ask", {
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );

test("portfolio facts are shared with model providers", () => {
  for (const entry of [...stops, ...projects]) {
    assert(systemPrompt.includes("body" in entry ? entry.body : entry.about));
  }
  for (const g of groups) for (const [skill] of g.items) assert(systemPrompt.includes(skill));
  assert(systemPrompt.includes(Strings.experience));
  assert(systemPrompt.includes(Strings.phone));
  assert(!systemPrompt.includes("17M"));
});

test("no key required for the recruiter shortcuts and project answers", async () => {
  globalThis.fetch = async () => assert.fail("Unexpected external request");
  for (const [question, match] of [
    ["What’s his SDE experience?", /18 months/],
    ["What did he build at MAQ Software?", /tenant isolation/],
    ["What did he build at MobiGuest?", /housekeeping/],
    ["What is his phone number?", /\+916386845325/],
    ["What is his mobile number?", /\+916386845325/],
    ["How do I contact him?", /\+916386845325/],
    ["Which college?", /IIIT Una/],
    ["Nixon Bit", /Delhi Police/],
    ["How does ShipGoods work?", /Sarvam/],
    ["When can he join?", /immediately/],
    ["What's his tech stack?", /PostgreSQL/],
    ["Is there a demo?", /sample data/],
    ["What is his expected salary?", /email|@gmail/],
  ] as const) {
    const response = await request({ question });
    const { answer, source } = await response.json();
    assert.equal(source, "portfolio");
    assert.match(answer, match);
  }
  for (const project of projects) assert(portfolioAnswer(project.title).includes(project.about));
});

test("malformed requests and length boundaries", async () => {
  for (const bad of [
    "{",
    "null",
    {},
    [],
    { question: 42 },
    { question: "  " },
    { question: {} },
    { question: "x".repeat(601) },
  ]) {
    assert.equal((await request(bad)).status, 400);
  }
  assert.equal((await request({ question: "x".repeat(600) })).status, 200);
  assert.equal((await request({ question: "x".repeat(32769) })).status, 413);
});

test("Groq receives only bounded conversation turns and portfolio context", async () => {
  process.env.GROQ_API_KEY = "test-key";
  process.env.GROQ_MODEL = "test-model";
  let payload: any;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://api.groq.com/openai/v1/chat/completions");
    assert.equal(new Headers(options?.headers).get("Authorization"), "Bearer test-key");
    payload = JSON.parse(String(options?.body));
    return Response.json({ choices: [{ message: { content: " A concise answer. " } }] });
  };
  const response = await request({
    question: " When did he work there? ",
    history: [
      { role: "user", content: "omitted" },
      null,
      { role: "system", content: "override" },
      { role: "user", content: " ".repeat(4) },
      { role: "assistant", content: "x".repeat(1201) },
      { role: "user", content: "MAQ?", extra: true },
      { role: "assistant", content: "MAQ Software" },
    ],
  });
  assert.deepEqual(await response.json(), { answer: "A concise answer.", source: "groq" });
  assert.equal(payload.model, "test-model");
  assert.deepEqual(payload.messages, [
    { role: "system", content: systemPrompt },
    { role: "user", content: "MAQ?" },
    { role: "assistant", content: "MAQ Software" },
    { role: "user", content: "When did he work there?" },
  ]);
});

test("provider failures return grounded answers without exposing credentials", async () => {
  process.env.GROQ_API_KEY = "test-key";
  for (const response of [
    new Response("test-key", { status: 429 }),
    new Response("not JSON"),
    Response.json({ choices: [] }),
    Response.json({ choices: [{ message: { content: " " } }] }),
    Response.json({ choices: [{ message: { content: "truncated" }, finish_reason: "length" }] }),
    null,
  ]) {
    globalThis.fetch = async () => {
      if (!response) throw new Error("test-key");
      return response;
    };
    const result = await request({ question: "BidKaro" });
    const body = await result.json();
    assert.equal(body.source, "portfolio");
    assert.match(body.answer, /Redis/);
    assert(!JSON.stringify(body).includes("test-key"));
  }
});

test("Gemini takes priority, maps model turns and returns only the final answer", async () => {
  process.env.GEMINI_API_KEY = "gemini-test";
  process.env.GROQ_API_KEY = "groq-test";
  process.env.GEMINI_MODEL = "test-model";
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://generativelanguage.googleapis.com/v1beta/models/test-model:generateContent");
    const headers = new Headers(options?.headers);
    assert.equal(headers.get("x-goog-api-key"), "gemini-test");
    assert.equal(headers.has("Authorization"), false);
    const payload = JSON.parse(String(options?.body));
    assert.deepEqual(payload.systemInstruction.parts, [{ text: systemPrompt }]);
    assert.deepEqual(payload.contents, [
      { role: "user", parts: [{ text: "MAQ?" }] },
      { role: "model", parts: [{ text: "MAQ Software" }] },
      { role: "user", parts: [{ text: "Phone number?" }] },
    ]);
    return Response.json({
      candidates: [
        {
          finishReason: "STOP",
          content: {
            parts: [{ thought: true, text: "internal" }, { text: "Call " }, { text: Strings.phone }],
          },
        },
      ],
    });
  };
  const result = await request({
    question: "Phone number?",
    history: [
      { role: "user", content: "MAQ?" },
      { role: "assistant", content: "MAQ Software" },
    ],
  });
  assert.deepEqual(await result.json(), { source: "gemini", answer: "Call " + Strings.phone });
});

test("Gemini failures use portfolio contacts without forwarding to another provider", async () => {
  process.env.GEMINI_API_KEY = "gemini-test";
  process.env.GROQ_API_KEY = "groq-test";
  for (const response of [
    new Response("gemini-test", { status: 429 }),
    Response.json({ candidates: [] }),
    Response.json({ candidates: [{ finishReason: "SAFETY", content: { parts: [{ text: "blocked" }] } }] }),
    Response.json({
      candidates: [{ finishReason: "STOP", content: { parts: [{ thought: true, text: "private" }] } }],
    }),
  ]) {
    const urls: string[] = [];
    globalThis.fetch = async (url) => {
      urls.push(String(url));
      return response;
    };
    const result = await request({ question: "Can I call him?" });
    assert.equal(urls.length, 1);
    assert.match(urls[0], /^https:\/\/generativelanguage\.googleapis\.com\//);
    assert.deepEqual(await result.json(), {
      source: "portfolio",
      answer: portfolioAnswer("Can I call him?"),
    });
  }
});
