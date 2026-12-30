import Strings from "./strings";
import projects from "@/data/projects";
import { stops } from "@/data/journey";

export const questionLimit = 600;
export const answerLimit = 1200;
export const historyLimit = 6;

export const linkLabel = new Map<string, string>([
  [Strings.dsaProfileLink, "Codolio · DSA practice"],
  [Strings.githubLink, "GitHub profile"],
  [Strings.linkedInLink, "LinkedIn profile"],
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

export function cleanQuestion(text: string) {
  return text.replace(/[\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").trim();
}

// Don't pass obvious credentials along to model providers, even in history.
export function sensitive(text: string) {
  return /(?:\b(?:AIza|AQ\.|gsk_|sk-)[a-z\d_-]{16,}|\bBearer\s+\S{12,}|\b(?:password|api[_ -]?key|access[_ -]?token)\s*[:=]\s*\S+)/i.test(
    text
  );
}

export const secretWarning =
  "Please remove any keys or passwords and ask again. I only need a question about Himanshu’s work.";
