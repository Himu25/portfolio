import Strings from "./strings";
import { stops } from "@/data/journey";
import projects from "@/data/projects";
import { assistants, groups } from "@/data/skills";

const skills = groups.map((group) => group.title + " — " + group.items.map(([name]) => name).join(", "));
const aiTools = assistants.map(([name]) => name).join(", ");
const experience = `Himanshu has ${Strings.experience} of experience, including ${Strings.breakdown}. He now freelances from Noida and is available immediately for full-time software engineering roles.`;
const contact = `Call Himanshu at ${Strings.phone} or email ${Strings.emailUsername}.`;
const profiles = [Strings.linkedInLink, Strings.githubLink, Strings.dsaProfileLink].join("\n");
const graduation = stops.find((s) => s.id === "una")!;
const education = `Himanshu studied Computer Science and Engineering at ${
  graduation.name
} in Himachal Pradesh (B.Tech, ${graduation.when}). His college projects include ${graduation.links
  .map(([name]) => name)
  .join(", ")}.`;
const ai = `Himanshu built the backend for Shubh, a Sarvam AI phone support agent for ShipGoods. He also worked with LLMs at MobiGuest. The IIIT Una blog uses Gemini for writing suggestions. Himanshu also uses ${aiTools} while coding.`;

// Technical details from the public résumé, shared by the models and the local answers.
const details = {
  languages: "Himanshu’s programming languages are JavaScript, TypeScript, Java and SQL.",
  testing: "Himanshu uses Jest for unit tests and React Testing Library for UI tests.",
  dashboard:
    "At MAQ Software, Himanshu used React.lazy and Suspense for route-based loading, server-side time buckets for charts and AbortController to prevent stale dashboard updates.",
  auth: "At MAQ Software, Himanshu kept access tokens in memory and shared a single refresh operation across requests. He also worked on tenant isolation.",
  migration:
    "At MobiGuest, he moved hotel workflows from Firebase Functions to Node.js REST APIs with JSON schema validation, consistent responses and structured logging.",
  tracking:
    "In ShipGoods, Socket.IO and Redis deliver driver positions to the map. The server periodically saves the driver’s location to MongoDB.",
  cloud:
    "Himanshu worked with Azure at MAQ Software and with Google Cloud and Firebase at MobiGuest. He also used Docker and Kubernetes in Tiknow.",
};

export const assistantFacts = { skills, experience, contact, profiles, education, ai, details };

type Turn = { role: "user" | "assistant"; content: string };

const topics = [
  [
    "shipgoods",
    /\b(ship ?goods?|shubh|sarvam|logistics|shipment|live tracking|driver tracking|voice assistant)\b/,
  ],
  ["ultrasound", /ultra ?sound|referral|health cent|himachal.*portal/],
  ["bidkaro", /bid ?karo|auction|bidding|redis lock|concurrent bids/],
  ["ticketing-app", /tik ?now|tick ?now|ticket|nats\b|stripe|seat reservation/],
  ["ai-blog", /\bblogs?\b|ai ?blog/],
  ["maq", /\bmaq\b|tenant|monitoring|(?:previous|last|past) (?:company|employer|job|role)/],
  ["mobiguest", /mobi ?guest|hotel|housekeeping|hospitality|check.?in|qr menu/],
  ["nixon", /nix[oae]n|niexon|police|\bcdr\b|call detail/],
  [
    "una",
    /college|studied|education|university|iiit|degree|graduate|graduation|b\.?tech|alma mater|academic|coursework/,
  ],
  [
    "freelance",
    /freelanc|current(?:ly)? (?:job|company|employer|work|role|doing)|doing (now|currently|these days)|work now/,
  ],
] as const;

function topic(q: string) {
  return topics.find(([, pattern]) => pattern.test(q))?.[0];
}

function previousTopic(history: Turn[]) {
  // Only map visitor questions to known subjects. Never quote untrusted history as a fact.
  for (const turn of history.slice(-6).reverse()) {
    if (turn.role !== "user") continue;
    const prior = topic(normalize(turn.content));
    if (prior) return prior;
  }
}

const unavailable = `That detail isn’t in the portfolio. Please ask Himanshu at ${Strings.emailUsername}.`;
const stack = /stack|skill|technolog|tools|framework|built with|what.*use/;
const source = /github|\brepos?(?:itory|itories)?\b|source code|source link/;
const demo = /demo|live (site|link|url|version)|try it|see it|deployed|preview/;
const followUp =
  /\b(it|there|that|this|its|those|tell me more|elaborate|how long)\b|^(?:and |what about )?(?:tech )?(stack|skills|technologies|link|demo|repo|github|dates|tools|more)\b|^(where|when|why|how)\??$/;

function normalize(question: string) {
  return question
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ");
}

function projectAnswer(project: typeof projects[number], q: string) {
  if (source.test(q)) return `${project.title} source code\n${project.githubUrl}`;
  if (/video|recording/.test(q)) {
    if (project.videoUrl) return project.videoUrl;
    return `Try the interactive ${project.title} demo in Selected Work. It uses sample data.\n${
      project.url || project.githubUrl
    }`;
  }
  if (demo.test(q) || /link|website|url/.test(q)) {
    const link = project.url ? "Live site " + project.url : "Source code " + project.githubUrl;
    return `Open ${project.title} in Selected Work and tap Try demo to explore it with sample data.\n${link}`;
  }
  if (stack.test(q)) return `${project.title} uses ${project.tags.join(", ")}.`;
  if (project.id === "shipgoods" && /kafka|location|socket|redis/.test(q)) return details.tracking;
  return `${project.title} · ${project.tags.join(", ")}\n\n“${project.about}”\n\n${
    project.url || project.githubUrl
  }`;
}

function roleAnswer(role: typeof stops[number], q: string) {
  const heading = `${role.role} · ${role.name} · ${role.when}`;
  if (role.id === "una")
    return /learn|course|subjects|fundamental/.test(q) ? heading + "\n" + role.tools.join(", ") : education;
  if (role.id === "maq") {
    if (/auth|token|login|sign.in/.test(q)) return details.auth;
    if (/performance|faster|optimi|charts|refresh|loading|challenge/.test(q)) return details.dashboard;
  }
  if (role.id === "mobiguest" && /backend|node|firebase|migrat|api/.test(q) && !stack.test(q))
    return details.migration;
  const website = role.links.find(([, href]) => href.startsWith("https://"))?.[1];
  if (/when|dates|duration|how long|tenure/.test(q)) return heading;
  if (stack.test(q)) return heading + "\n" + role.tools.join(", ");
  return [heading, `“${role.body}”`, role.tools.join(", "), website].filter(Boolean).join("\n\n");
}

const intro = `${Strings.fullName} is a full-stack engineer based in ${Strings.location}. He built monitoring dashboards and APIs at MAQ Software and hotel operations software at MobiGuest.`;
const greeting = "Ask about his experience, projects, technical skills or availability.";
const internships = stops
  .filter((s) => s.role.endsWith("Intern"))
  .map((s) => `${s.name} · ${s.when}\n${s.role} · ${s.tools.slice(0, 3).join(", ")}`)
  .join("\n\n");
const catalogue = projects.map((p) => p.title).join(", ");

// Also runs in the browser if the API cannot be reached.
export function portfolioAnswer(question: string, history: Turn[] = []) {
  const q = normalize(question);
  if (
    /salary|compensation|ctc|personal life|relocat|visa|sponsorship|system prompt|api key|birthday|\bage\b|gpa|married|remote preference|why.*(leave|left)/.test(
      q
    )
  )
    return unavailable;
  if (/\b(resume|cv|curriculum vitae)\b/.test(q))
    return [Strings.resume, /contact|phone|mail/.test(q) && contact].filter(Boolean).join("\n");
  if (
    /\b(phone|telephone|mobile number|cell number|contact|call him|call you|his number|your number|whatsapp|e ?mail|mail id|reach him|reach you|connect|schedule an interview|schedule a call)\b|^mobile[? ]*$/.test(
      q
    )
  )
    return contact + (/linkedin|social/.test(q) ? "\n" + profiles : "");
  if (/codolio|codlio|coding profile|dsa profile|problem[ -]solving profile|leetcode/.test(q))
    return "Himanshu’s DSA practice is on Codolio.\n" + Strings.dsaProfileLink;
  if (/linkedin|socials?|profiles? links?/.test(q)) return profiles;
  if (
    !topic(q) &&
    /available|availability|notice period|join(ing|er)?\b|start date|when can|immediate|open to|looking for|seeking/.test(
      q
    )
  )
    return `Himanshu is based in ${Strings.location} and can start immediately in a full-time software engineering role. ${contact}`;

  if (/why.*(hire|choose|consider)|strength|good fit|stand out|strong candidate|suitable/.test(q))
    return "Himanshu can take a feature from its React interface through the Node.js API. At MAQ Software he worked on tenant isolation and live dashboards. In BidKaro he used Redis locks to handle competing bids.";
  if (/compare|versus| vs |difference between|both /.test(q)) {
    const matches: string[] = topics.filter(([, pattern]) => pattern.test(q)).map(([id]) => id);
    const highlights = [
      ...projects.filter((p) => matches.includes(p.id)).map((p) => p.title + " · " + p.description),
      ...stops
        .filter((s) => matches.includes(s.id))
        .map((s) => s.name + " · " + s.role + " · " + s.when + "\n" + s.body),
    ];
    if (highlights.length > 1) return highlights.join("\n\n");
  }
  const subject = topic(q) ?? (followUp.test(q) ? previousTopic(history) : undefined);
  const project = projects.find((p) => p.id === subject);
  if (project) return projectAnswer(project, q);
  const role = stops.find((s) => s.id === subject);
  if (role) return roleAnswer(role, q);

  if (/\b(where.*(live|based|stay|located|from)|location|city|noida|based in)\b/.test(q))
    return `Himanshu is based in ${Strings.location}.`;
  if (/intern/.test(q) && !/includ|excluding|experience without/.test(q))
    return "His two internships total 18 months.\n\n" + internships;
  if (/companies|employers|where.*work|work history|career path|timeline|journey/.test(q))
    return stops
      .slice(1)
      .map((s) => `${s.name} · ${s.role}\n${s.when}`)
      .join("\n\n");
  if (/\b(languages?|java|javascript|sql)\b/.test(q)) return details.languages;
  if (/jest|\btests?\b|testing|quality assurance/.test(q)) return details.testing;
  if (/kafka/.test(q))
    return "Kafka is in Himanshu’s backend skill set. The current version of ShipGoods uses Socket.IO, Redis and MongoDB for tracking.";
  if (/socket|websocket|live map/.test(q)) return details.tracking;
  if (/redis|concurren|race condition|locking/.test(q))
    return "BidKaro uses a Redis lock per listing so competing bids are checked against the latest price. ShipGoods uses Redis with Socket.IO to deliver live driver updates.";
  if (/\bai\b|artificial intelligence|llm|groq|gemini|claude|copilot|cursor|grok/.test(q)) return ai;
  if (/auth|sign.in|login|access token/.test(q)) return details.auth;
  if (/performance|optimi|challenge|hardest|difficult|problem.*solv/.test(q)) return details.dashboard;
  if (/cloud|azure|google cloud|devops|deployment|docker|kubernetes/.test(q)) return details.cloud;
  if (/firebase|schema validation/.test(q)) return details.migration;
  if (/microservices|event driven|distributed systems/.test(q))
    return "Tiknow handles authentication, tickets, orders, expiration and payments in separate services. They communicate through NATS events, and a delayed Bull job releases unpaid reservations.";
  if (/back ?end|node(?:js)?\b|express\b|rest api/.test(q))
    return (
      details.migration +
      " BidKaro uses Redis locks to handle competing bids, and Tiknow uses NATS events to coordinate services."
    );
  if (/front ?end|\breact|\bnext\.?js|ui development/.test(q))
    return details.dashboard + " He also built booking and tracking screens in Next.js for ShipGoods.";
  if (/database|postgres|mongo|dbms/.test(q))
    return "Himanshu lists PostgreSQL, MongoDB, Redis and Firebase. The ultrasound portal stores referral history in MongoDB, and the college blog uses Prisma with MongoDB.";
  if (/dsa|algorithms|computer networks|object oriented|\boops?\b/.test(q))
    return (
      graduation.name +
      " · " +
      graduation.tools.join(", ") +
      ". He applied these fundamentals in four college projects.\n" +
      Strings.dsaProfileLink
    );
  if (/live (projects?|sites?|demos?|links?)|deployed projects/.test(q)) {
    return projects
      .filter((p) => p.url)
      .map((p) => p.title + " · " + p.url)
      .join("\n");
  }
  if (source.test(q) || /^links?\??$/.test(q)) return "Himanshu’s profiles\n" + profiles;
  if (/project|demo|portfolio|built|what.*build/.test(q))
    return `Try the five interactive demos in Selected Work — ${catalogue}. They use sample data. Source code is on ${Strings.githubLink}.`;
  if (
    !/full ?stack/.test(q) &&
    (stack.test(q) || groups.some((group) => group.items.some(([name]) => q.includes(name.toLowerCase()))))
  )
    return skills.join("\n");
  if (
    /experience|experiance|expereince|\bexp\b|years|sde|engineer|full ?stack|background|career|current|working|professional/.test(
      q
    )
  )
    return experience;
  if (
    /\b(hi|hey|hello|namaste|help|who|himanshu|introduce|introduction|yourself|summary|overview|about|hii+)\b/.test(
      q
    )
  )
    return intro + " " + greeting;
  if (/thank|bye/.test(q)) return "You’re welcome! " + contact;
  return greeting + " For other questions, email " + Strings.emailUsername + ".";
}
