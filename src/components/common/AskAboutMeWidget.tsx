"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/portfolio/Icons";
import { portfolioAnswer } from "@/constants/portfolioAnswers";
import Strings from "@/constants/strings";
import projects from "@/data/projects";
import { stops } from "@/data/journey";
import "./assistant.css";

const suggestions = [
  "What’s his SDE experience?",
  "What did he build at MAQ?",
  "Which projects use AI?",
  "When can he join?",
];

type Message = { role: "user" | "assistant"; content: string; source?: "portfolio" | "groq" | "gemini" };

const linkLabel = new Map<string, string>([
  [Strings.githubLink, "GitHub profile"],
  [Strings.linkedInLink, "LinkedIn profile"],
  [Strings.maqLink, "MAQ Software"],
]);
for (const project of projects) {
  linkLabel.set(project.githubUrl, project.title + " on GitHub");
  if (project.url) linkLabel.set(project.url, "Open " + project.title);
  if (project.videoUrl) linkLabel.set(project.videoUrl, "Watch " + project.title + " demo");
}

for (const stop of stops) {
  for (const [name, href] of stop.links) {
    if (href.startsWith("https://")) linkLabel.set(href, name);
  }
}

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

  function reset() {
    pending.current?.abort();
    pending.current = null;
    setMessages([]);
    setInput("");

    setLoading(false);
  }

  async function ask(value: string) {
    const question = value.trim();
    if (!question || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    const timer = setTimeout(() => controller.abort(), 20000);

    setLoading(true);
    setInput("");
    setMessages([...messages, { role: "user", content: question }]);
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          question,
          history: messages.slice(-6).map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await response.json();
      if (!response.ok || typeof data?.answer !== "string" || !data.answer.trim()) throw new Error();
      if (pending.current !== controller) return;
      setMessages((prev) => [...prev, { role: "assistant", content: data.answer, source: data.source }]);
    } catch {
      if (pending.current !== controller) return;
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: portfolioAnswer(question, messages), source: "portfolio" },
      ]);
    } finally {
      clearTimeout(timer);
      if (pending.current === controller) {
        pending.current = null;
        setLoading(false);
      }
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Ask about Himanshu"
        aria-haspopup="dialog"
        className="ask-trigger"
        onClick={() => {
          onOpen();
          dialog.current?.showModal();
          if (window.matchMedia("(pointer:fine)").matches) dialog.current?.querySelector("input")?.focus();
        }}
      >
        <Icon name="sparkle" size={16} />
        <span>
          Ask<span className="ask-label"> about me</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="ask-panel"
        aria-labelledby="ask-title"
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
          <p className="ask-notice">Questions may be sent to Gemini or Groq.</p>
          <form
            className="ask-compose"
            onSubmit={(event) => {
              event.preventDefault();
              ask(input);
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question…"
              maxLength={600}
              aria-label="Your question"
              readOnly={loading}
            />
            <button disabled={loading || !input.trim()} aria-label="Send question">
              <Icon name="up" size={18} />
            </button>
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
