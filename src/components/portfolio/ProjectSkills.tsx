import { Icon } from "./Icons";

const logos: Record<string, string> = {
  "Next.js": "/skills/nextjs.png",
  "Node.js": "/skills/nodejs.svg",
  "Express.js": "/skills/express.svg",
  "Socket.IO": "/skills/socket-io.png",
  Redis: "/skills/redis.svg",
  MongoDB: "/skills/mongodb.svg",
  "Redux Toolkit": "/skills/redux.svg",
  Groq: "/skills/groq.svg",
  Svelte: "/skills/svelte.svg",
  TypeScript: "/skills/typescript.svg",
  Docker: "/skills/docker.svg",
  Kubernetes: "/skills/kubernetes.svg",
  Gemini: "/skills/gemini-color.svg",
};
const symbols = {
  "Sarvam AI": "audio",
  Leaflet: "pin",
  "Passport.js": "shield",
  NextAuth: "shield",
  Stripe: "card",
  NATS: "audio",
} as const;

export default function ProjectSkills({
  skills = [],
  compact = false,
}: {
  skills?: string[];
  compact?: boolean;
}) {
  return (
    <ul className="tools" aria-label="Technologies used">
      {(compact ? skills.slice(0, 5) : skills).map((skill) => (
        <li key={skill} data-skill={skill}>
          {logos[skill] ? (
            <picture>
              <img src={logos[skill]} width={15} height={15} alt="" loading="lazy" />
            </picture>
          ) : (
            <Icon name={symbols[skill as keyof typeof symbols] ?? "code"} size={15} />
          )}
          {skill}
        </li>
      ))}
    </ul>
  );
}
