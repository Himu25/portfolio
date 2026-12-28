import { systemPrompt } from "@/constants/aboutMeContext";
import { answerLimit, linkLabel, sensitive } from "@/constants/chat";
import Strings from "@/constants/strings";
import { readJson } from "./io";

type Turn = { role: "user" | "assistant"; content: string };
type Provider = "gemini" | "groq";

function safeAnswer(value: unknown, key: string) {
  if (typeof value !== "string") return;
  const answer = value.trim();
  if (
    !answer ||
    answer.length > answerLimit ||
    /[\p{Cs}\p{Cc}]/u.test(answer.replace(/[\n\r\t]/g, "")) ||
    sensitive(answer) ||
    answer.includes(key) ||
    /<\/?[a-z][^>]*>|[\u202a-\u202e\u2066-\u2069]/iu.test(answer)
  )
    return;
  for (const url of answer.match(/(?:https?:\/\/|www\.)[^\s]+/gi) ?? []) {
    if (!linkLabel.has(url.replace(/[.,)]+$/, ""))) return;
  }
  for (const email of answer.match(/[\w.+-]+@[\w.-]+\.[a-z]+/gi) ?? []) {
    if (email.toLowerCase() !== Strings.emailUsername.toLowerCase()) return;
  }
  for (const number of answer.match(/\+?\d[\d ()-]{8,20}\d/g) ?? []) {
    const digits = number.replace(/\D/g, "");
    if (digits.length >= 10 && digits !== Strings.phone.slice(1) && digits !== Strings.phone.slice(-10))
      return;
  }
  return answer;
}

export async function generate(provider: Provider, key: string, turns: Turn[], signal: AbortSignal) {
  const gemini = provider === "gemini";
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.1-flash-lite";
  const url = gemini
    ? `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
    : "https://api.groq.com/openai/v1/chat/completions";
  const body = gemini
    ? {
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: turns.map(({ role, content }) => ({
          role: role === "assistant" ? "model" : "user",
          parts: [{ text: content }],
        })),
        generationConfig: { maxOutputTokens: 1024 },
      }
    : {
        model: process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-120b",
        messages: [{ role: "system", content: systemPrompt }, ...turns],
        temperature: 0.2,
        max_completion_tokens: 1024,
      };
  const headers = new Headers({ "Content-Type": "application/json" });
  if (gemini) headers.set("x-goog-api-key", key);
  else headers.set("Authorization", "Bearer " + key);
  const response = await fetch(url, {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal,
    headers,
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    void response.body?.cancel().catch(() => {});
    return { reason: "http_" + response.status };
  }
  const data = await readJson(response, 65536, signal);
  let text: unknown;
  if (gemini) {
    const candidate = data?.candidates?.[0];
    if (
      candidate?.finishReason === "STOP" &&
      Array.isArray(candidate.content?.parts) &&
      !data.promptFeedback?.blockReason
    ) {
      text = candidate.content.parts
        .filter(
          (part: { text?: unknown; thought?: boolean } | null) =>
            part && !part.thought && typeof part.text === "string"
        )
        .map((part: { text: string }) => part.text)
        .join("");
    }
  } else {
    const choice = data?.choices?.[0];
    if (choice?.finish_reason === "stop" && !choice.message?.refusal && !choice.message?.tool_calls)
      text = choice.message?.content;
  }
  const answer = safeAnswer(text, key);
  return answer ? { answer } : { reason: "invalid_reply" };
}
