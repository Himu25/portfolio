"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import { portfolioAnswer } from "@/constants/portfolioAnswers";
import Strings from "@/constants/strings";
import {
  cleanQuestion,
  questionLimit,
  answerLimit,
  historyLimit,
  linkLabel,
  sensitive,
  secretWarning,
} from "@/constants/chat";
import "./assistant.css";

const suggestions = [
  "What’s his SDE experience?",
  "What did he build at MAQ?",
  "Which projects use AI?",
  "When can he join?",
];

type Message = { role: "user" | "assistant"; content: string; source?: "portfolio" | "groq" | "gemini" };

function Answer({ content }: { content: string }) {
  // Treat model output as plain text and only link exact portfolio destinations.
  return (
    <>
      {content
        .replace(/\*\*|`/g, "")
        .replaceAll(Strings.resume, "[resume]")
        .split(/(\[resume\]|\+\d[\d -]{7,18}\d|https:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[a-z]+)/gi)
        .map((part, i) => {
          if (part === "[resume]")
            return (
              <a key={i} href={Strings.resume} target="_blank" rel="noreferrer">
                View résumé (PDF)
              </a>
            );
          if (part.replace(/[ -]/g, "") === Strings.phone) {
            return (
              <a key={i} href={Strings.phoneLink}>
                {Strings.phone}
              </a>
            );
          }
          if (part.toLowerCase() === Strings.emailUsername.toLowerCase())
            return (
              <a href={Strings.emailLink} key={i}>
                {part}
              </a>
            );
          const url = part.replace(/[.,)]+$/, "");
          if (url.startsWith("https://") && linkLabel.has(url)) {
            return (
              <span key={i}>
                <a href={url} target="_blank" rel="noreferrer">
                  {linkLabel.get(url)}
                </a>
                {part.slice(url.length)}
              </span>
            );
          }
          return part;
        })}
    </>
  );
}

export default function AskAboutMeWidget({ onOpen }: { onOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pending = useRef<AbortController | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const retryAt = useRef(0);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    const panel = dialog.current;
    // Some mobile browsers shrink only the visual viewport for the virtual keyboard.
    function resize() {
      if (!viewport || !panel) return;
      panel.style.setProperty("--visible-height", viewport.height + "px");
      panel.style.setProperty(
        "--keyboard-inset",
        Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) + "px"
      );
    }
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      pending.current?.abort();
      pending.current = null;
    };
  }, []);
  useEffect(() => {
    const body = log.current;
    if (!body) return;
    const last = body.querySelector<HTMLElement>('[role="log"] > :last-child');
    // Keep the beginning of long answers visible above the phone keyboard.
    if (last && last.offsetHeight > body.clientHeight - 36) {
      body.scrollTop += last.getBoundingClientRect().top - body.getBoundingClientRect().top - 14;
    } else {
      body.scrollTop = messages.length ? body.scrollHeight : 0;
    }
  }, [messages, loading]);

  function cancel() {
    if (!pending.current) return;
    pending.current.abort();
    pending.current = null;
    setLoading(false);
    setInput(messages.at(-1)?.content ?? "");
    setMessages((prev) => prev.slice(0, -1));
    setNotice("Request cancelled. You can edit and resend your question.");
  }

  function reset() {
    cancel();
    setMessages([]);
    setInput("");
    setNotice("");
  }

  async function ask(value: string) {
    const question = cleanQuestion(value);
    if (!question || pending.current) return;
    if (sensitive(question)) {
      setNotice(secretWarning);
      setInput("");
      return;
    }

    const controller = new AbortController();
    pending.current = controller;
    const timer = setTimeout(() => controller.abort(), 15000);
    setNotice("");
    setLoading(true);
    setInput("");
    // Keep the last twenty exchanges in this tab only.
    setMessages([...messages.slice(-38), { role: "user", content: question }]);
    const history = messages
      .slice(-historyLimit)
      .filter((m) => m.role === "user")
      .map(({ role, content }) => ({ role, content }));
    let reply: Message = {
      role: "assistant",
      content: portfolioAnswer(question, history),
      source: "portfolio",
    };
    try {
      if (navigator.onLine === false || retryAt.current > Date.now()) return;
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        cache: "no-store",
        redirect: "error",
        body: JSON.stringify({ question, history }),
      });
      if (response.status === 429) {
        const seconds = Number(response.headers.get("Retry-After")) || 10;
        retryAt.current = Date.now() + Math.min(60, Math.max(seconds, 1)) * 1000;
      }
      if (!response.ok) return;
      const data = await response.json();
      if (
        typeof data?.answer === "string" &&
        data.answer.trim() &&
        data.answer.length <= answerLimit &&
        ["portfolio", "gemini", "groq"].includes(data.source)
      ) {
        reply = { role: "assistant", content: data.answer.trim(), source: data.source };
      }
    } catch {
      // Offline, timeout or invalid JSON. The local reply is already prepared.
    } finally {
      clearTimeout(timer);
      if (pending.current === controller) {
        pending.current = null;
        setLoading(false);
        setMessages((prev) => [...prev, reply]);
      }
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Ask about Himanshu"
        title="Ask about Himanshu"
        aria-haspopup="dialog"
        className="ask-trigger"
        onClick={() => {
          onOpen();
          dialog.current?.showModal();
          if (window.matchMedia("(pointer:fine)").matches) dialog.current?.querySelector("input")?.focus();
        }}
      >
        <Icon name="sparkle" size={16} />
        <svg
          className="chat-icon"
          viewBox="0 0 28 28"
          width="27"
          height="27"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24.5 13.5c0 5.8-4.6 10.1-10.5 10.1a11 11 0 0 1-4.5-.9L4 24.3l1.5-5.1a9.7 9.7 0 0 1-2-5.7C3.5 7.8 8.1 3.4 14 3.4s10.5 4.4 10.5 10.1Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 7.5c.8 3.8 2.3 5.3 6 6-3.7.8-5.2 2.3-6 6-.8-3.7-2.3-5.2-6-6 3.7-.7 5.2-2.2 6-6Z"
            fill="currentColor"
          />
        </svg>
        <span>
          Ask<span className="ask-label"> about me</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="ask-panel"
        aria-labelledby="ask-title"
        onClose={cancel}
        data-sentry-block="true"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="ask-inner">
          <div className="ask-head">
            <span className="ask-mark">
              <Icon name="sparkle" size={21} />
            </span>
            <div>
              <h2 id="ask-title">Ask about Himanshu</h2>
              <p>Portfolio assistant</p>
            </div>
            <button onClick={reset} title="New conversation" aria-label="New conversation">
              <Icon name="reset" size={17} />
            </button>
            <button onClick={() => dialog.current?.close()} aria-label="Close chat">
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="ask-body" ref={log}>
            {!messages.length && (
              <div className="ask-start">
                <h3>What would you like to know?</h3>
                <p>Ask about a project, his experience or how to reach him.</p>
                <div className="ask-options">
                  {suggestions.map((q) => (
                    <button key={q} onClick={() => ask(q)}>
                      {q}
                      <Icon name="upRight" size={15} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div role="log" aria-label="Conversation" aria-live="polite">
              {messages.map((m, i) => (
                <div className="ask-message" data-role={m.role} key={i}>
                  {m.role === "assistant" ? (
                    <>
                      <small>
                        {m.source === "gemini"
                          ? "Gemini · Portfolio assistant"
                          : m.source === "groq"
                          ? "Groq · Portfolio assistant"
                          : "From the portfolio"}
                      </small>
                      <Answer content={m.content} />
                    </>
                  ) : (
                    m.content
                  )}
                </div>
              ))}
              {loading && (
                <p className="ask-loading" role="status">
                  Checking the portfolio…
                </p>
              )}
            </div>
          </div>
          <p className="ask-notice" role="status">
            {notice || "Gemini or Groq may process your questions."}
          </p>
          <form
            className="ask-compose"
            onSubmit={(event) => {
              event.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={field}
              autoComplete="off"
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setNotice("");
              }}
              placeholder="Ask a question…"
              maxLength={questionLimit}
              aria-label="Your question"
              readOnly={loading}
            />
            {loading ? (
              <button
                key="stop"
                type="button"
                aria-label="Stop answer"
                onClick={() => {
                  cancel();
                  field.current?.focus();
                }}
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
                  <rect x="1" y="1" width="12" height="12" rx="2" fill="currentColor" />
                </svg>
              </button>
            ) : (
              <button key="send" type="submit" disabled={!cleanQuestion(input)} aria-label="Send question">
                <Icon name="up" size={18} />
              </button>
            )}
          </form>
          <div className="ask-footer">
            <a href={Strings.phoneLink} aria-label={`Call Himanshu at ${Strings.phone}`}>
              <Icon name="phone" size={14} /> {Strings.phone}
            </a>
            <a href={Strings.emailLink}>
              Email Himanshu <Icon name="upRight" size={12} />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
