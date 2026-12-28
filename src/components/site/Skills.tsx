import SectionTitle from "./SectionTitle";

const assistants = [
  ["Claude Code", "/skills/claude.svg"],
  ["Cursor", "/skills/cursor.svg"],
  ["GitHub Copilot", "/skills/githubcopilot.svg"],
  ["Grok", "/skills/grok.svg"],
];

const groups = [
  {
    title: "Frontend",
    items: [
      ["React", "/skills/react.svg"],
      ["Next.js", "/skills/nextjs.png"],
      ["TypeScript", "/skills/typescript.svg"],
      ["Svelte", "/skills/svelte.svg"],
      ["Tailwind CSS", "/skills/tailwind-css.svg"],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", "/skills/nodejs.svg"],
      ["Express.js", "/skills/express.svg"],
      ["REST APIs", "/skills/rest-api.svg"],
      ["Kafka", "/skills/kafka.svg"],
      ["Socket.IO", "/skills/socket-io.png"],
    ],
  },
  {
    title: "Databases & cloud",
    items: [
      ["PostgreSQL", "/skills/postgresql.svg"],
      ["Redis", "/skills/redis.svg"],
      ["MongoDB", "/skills/mongodb.svg"],
      ["Azure", "/skills/azure.svg"],
      ["Firebase", "/skills/firebase.svg"],
    ],
  },
  {
    title: "Tools & AI",
    items: [
      ["Git", "/skills/git.svg"],
      ["Docker", "/skills/docker.svg"],
      ["Kubernetes", "/skills/kubernetes.svg"],
      ["Gemini", "/skills/gemini-color.svg"],
      ["Groq", "/skills/groq.svg"],
    ],
  },
];

export default function Skills() {
  return (
    <section className="wrap section" id="skills">
      <SectionTitle index="02" label="Skills">
        My <span>toolkit.</span>
      </SectionTitle>
      <div className="ai-workflow reveal">
        <ul aria-label="AI coding tools">
          {assistants.map(([name, src]) => (
            <li key={name}>
              <picture>
                <img src={src} width={16} height={16} alt="" loading="lazy" />
              </picture>
              {name}
            </li>
          ))}
        </ul>
        <p>
          <strong>I build with AI in the loop.</strong> I use it to explore unfamiliar code, compare
          approaches and write tests for edge cases.
        </p>
      </div>
      <div className="toolbox reveal">
        {groups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map(([name, file]) => (
                <li key={name} data-tool={name}>
                  <picture>
                    <img src={file} width="21" height="21" loading="lazy" alt="" />
                  </picture>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
