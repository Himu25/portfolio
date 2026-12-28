import { NextResponse } from "next/server";
import { portfolioAnswer } from "@/constants/portfolioAnswers";
import { cleanQuestion, questionLimit, historyLimit, sensitive, secretWarning } from "@/constants/chat";
import { checkHeaders, readJson, RequestError, withDeadline } from "@/server/chat/io";
import { reserve } from "@/server/chat/limits";
import { generate } from "@/server/chat/provider";

export const runtime = "nodejs";

function json(body: object, status = 200, extra: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", ...extra },
  });
}

function validText(text: unknown): text is string {
  return (
    typeof text === "string" &&
    !!cleanQuestion(text).replace(/[\p{C}\s]/gu, "") &&
    !/[\p{Cs}\p{Cc}]/u.test(text.replace(/[\n\r\t]/g, ""))
  );
}

function recentQuestions(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value
    .slice(-historyLimit)
    .flatMap((turn) => {
      if (
        turn?.role !== "user" ||
        !validText(turn.content) ||
        turn.content.length > questionLimit ||
        sensitive(turn.content)
      )
        return [];
      return [{ role: "user" as const, content: cleanQuestion(turn.content) }];
    })
    .slice(-3);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    checkHeaders(req);
    body = await withDeadline(req.signal, 4000, (signal) => readJson(req, 32768, signal));
  } catch (error) {
    if (error instanceof RequestError) return json({ error: error.message }, error.status);
    return json({ error: "Invalid request." }, 400);
  }
  if (!body || typeof body !== "object" || !("question" in body) || !validText(body.question))
    return json({ error: "Ask a question first." }, 400);
  const question = cleanQuestion(body.question);
  if (question.length > questionLimit) return json({ error: "Use 600 characters or fewer." }, 400);
  if (sensitive(question)) return json({ answer: secretWarning, source: "portfolio" });
  const history = recentQuestions("history" in body ? body.history : undefined);
  const fallback = () => json({ answer: portfolioAnswer(question, history), source: "portfolio" });
  const gemini = process.env.GEMINI_API_KEY?.trim();
  const key = gemini || process.env.GROQ_API_KEY?.trim();
  if (!key) return fallback();
  const source = gemini ? "gemini" : "groq";
  const budget = reserve(req.headers);
  if (!budget.release)
    return json({ error: "Too many requests." }, 429, { "Retry-After": String(budget.retryAfter) });
  const started = Date.now();
  let reason = "network";
  try {
    // Never promote a visitor's supplied text to the model or system role.
    const turns = history.flatMap((turn, i) => [
      turn,
      { role: "assistant" as const, content: portfolioAnswer(turn.content, history.slice(0, i)) },
    ]);
    const result = await withDeadline(req.signal, 10000, (signal) =>
      generate(source, key, [...turns, { role: "user", content: question }], signal)
    );
    if (result.answer) return json({ answer: result.answer, source });
    reason = result.reason || "invalid_reply";
  } catch (error) {
    if (req.signal.aborted) return json({ error: "Request cancelled." }, 408);
    if (error instanceof RequestError) reason = error.status === 408 ? "timeout" : "invalid_response";
  } finally {
    budget.release();
  }
  // Keep diagnostics free of question text, IP addresses, keys and upstream bodies.
  if (process.env.NODE_ENV === "production")
    console.warn("chat_fallback", { source, reason, elapsedMs: Date.now() - started });
  return fallback();
}
