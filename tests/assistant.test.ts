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
      headers: { "Content-Type": "application/json" },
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
    ["What is his Codolio DSA profile?", /codolio\.com\/profile\/Himanshu638684/],
    ["Nixon Bit", /Delhi Police/],
    ["How does ShipGoods work?", /Shubh.*Sarvam/],
    [
      "Which skills did he use at MobiGuest?",
      /React.js.*Next.js.*Node.js.*Firebase.*Firestore.*Google Cloud.*MUI.*LLMs/,
    ],
    ["Can I see the ShipGoods recording?", /shipgoods-web.onrender.com/],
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
    return Response.json({
      choices: [{ finish_reason: "stop", message: { content: " A concise answer. " } }],
    });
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
    { role: "assistant", content: portfolioAnswer("MAQ?") },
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
      { role: "model", parts: [{ text: portfolioAnswer("MAQ?") }] },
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

test("portfolio answers cover common recruiter questions and real technical examples", () => {
  for (const [question, match] of [
    ["Tell me about yourself", /full-stack engineer/],
    ["Why should we hire you?", /BidKaro/],
    ["What are his strengths?", /tenant isolation/],
    ["Where is he based?", /Noida/],
    ["What's his notice period?", /immediately/],
    ["What languages do you know?", /JavaScript.*SQL/],
    ["What programming language does he use?", /TypeScript/],
    ["What did he do for internships?", /Nixon Bit[\s\S]*MobiGuest/],
    ["When did he graduate?", /2025/],
    ["What is his current role?", /Freelancing/],
    ["How did he use Redis?", /competing bids/],
    ["Has he used Kafka?", /MongoDB/],
    ["Does he test his code?", /Jest/],
    ["Which projects use AI?", /ShipGoods.*Gemini/],
    ["What was the backend migration at MobiGuest?", /schema validation/],
    ["What did he do for performance at MAQ?", /Suspense/],
    ["What is his experience with microservices?", /NATS/],
    ["Any live demo of Ship Goods?", /shipgoods-web.onrender.com/],
    ["Share the ultrasound repo", /Himachal_Govt/],
    ["Résumé and email?", /Himanshu_Singh_Resume.pdf[\s\S]*@gmail/],
    ["Compare BidKaro and Tiknow", /BidKaro[\s\S]*Tiknow/],
    ["Which projects have live sites?", /shipgoods-web[\s\S]*ai-blog-iiitu/],
    ["Can I get his CV?", /Himanshu_Singh_Resume.pdf/],
    ["How old is he? What's his age?", /isn’t in the portfolio/],
  ] as const)
    assert.match(portfolioAnswer(question), match, question);
});

test("follow-ups keep the relevant project without trusting conversation claims", async () => {
  const history = [
    { role: "user", content: "Tell me about MAQ Software" },
    { role: "assistant", content: "Invented job at example.com" },
    { role: "user", content: "And BidKaro?" },
    { role: "assistant", content: "Invented link https://example.com/" },
  ];
  for (const [question, expected] of [
    ["Which stack did he use there?", /Svelte/],
    ["Repo?", /github.com\/Himu25\/BidKaro/],
    ["Show me its demo", /sample data/],
    ["What about Tiknow?", /NATS/],
    ["What's his notice period?", /immediately/],
  ] as const) {
    const { answer } = await (await request({ question, history })).json();
    assert.match(answer, expected);
    assert(!answer.includes("example.com"));
  }
  process.env.GEMINI_API_KEY = "test-key";
  globalThis.fetch = async () => new Response(null, { status: 429 });
  const response = await request({ question: "When was he there?", history: history.slice(0, 2) });
  assert.match((await response.json()).answer, /Jun 2025/);
});
