import { NextResponse } from "next/server";
import { portfolioAnswer, systemPrompt } from "@/constants/aboutMeContext";

export const runtime = "nodejs";

function validMessage(message: unknown): message is { role: "user" | "assistant"; content: string } {
  return (
    !!message &&
    typeof message === "object" &&
    "role" in message &&
    (message.role === "user" || message.role === "assistant") &&
    "content" in message &&
    typeof message.content === "string" &&
    !!message.content.trim() &&
    message.content.length <= 1200
  );
}

export async function POST(req: Request) {
  const badRequest = (error: string, status = 400) => NextResponse.json({ error }, { status });
  if (Number(req.headers.get("content-length")) > 32768) return badRequest("Request too large.", 413);
  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 32768) return badRequest("Request too large.", 413);
    body = JSON.parse(text);
  } catch {
    return badRequest("Invalid request body.");
  }
  if (
    !body ||
    typeof body !== "object" ||
    !("question" in body) ||
    typeof body.question !== "string" ||
    !body.question.trim()
  ) {
    return badRequest("Ask a question first.");
  }
  const question = body.question.trim();
  if (question.length > 600) return badRequest("Use 600 characters or fewer.");
  const history =
    "history" in body && Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter(validMessage)
          .map(({ role, content }) => ({ role, content }))
      : [];

  const fallback = () =>
    NextResponse.json({ answer: portfolioAnswer(question, history), source: "portfolio" });
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (!geminiKey && !groqKey) return fallback();

  const controller = new AbortController();
  const cancel = () => controller.abort();
  const timer = setTimeout(cancel, 15000);
  req.signal.addEventListener("abort", cancel, { once: true });
  try {
    if (geminiKey) {
      const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.1-flash-lite";
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model
        )}:generateContent`,
        {
          method: "POST",
          cache: "no-store",
          redirect: "error",
          signal: controller.signal,
          headers: { "Content-Type": "application/json", "x-goog-api-key": geminiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [...history, { role: "user", content: question }].map(({ role, content }) => ({
              role: role === "assistant" ? "model" : "user",
              parts: [{ text: content }],
            })),
            generationConfig: { maxOutputTokens: 1024 },
          }),
        }
      );
      if (!response.ok) return fallback();
      const data = await response.json();
      const candidate = data?.candidates?.[0];
      if (candidate?.finishReason !== "STOP" || !Array.isArray(candidate.content?.parts)) return fallback();
      const answer = candidate.content.parts
        .filter(
          (part: { text?: string; thought?: boolean } | null) =>
            part && !part.thought && typeof part.text === "string"
        )
        .map((part: { text: string }) => part.text)
        .join("")
        .trim();
      if (!answer) return fallback();
      return NextResponse.json({ answer, source: "gemini" });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      cache: "no-store",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${groqKey}` },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-120b",
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: question },
        ],
        temperature: 0.2,
        max_completion_tokens: 1024,
      }),
    });
    if (!response.ok) return fallback();
    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim() || data.choices[0].finish_reason === "length")
      return fallback();
    return NextResponse.json({ answer: answer.trim(), source: "groq" });
  } catch {
    return fallback();
  } finally {
    clearTimeout(timer);
    req.signal.removeEventListener("abort", cancel);
  }
}
