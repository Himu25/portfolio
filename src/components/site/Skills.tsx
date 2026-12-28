import SectionTitle from "./SectionTitle";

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
    title: "Backend & data",
    items: [
      ["Node.js", "/skills/nodejs.svg"],
      ["MongoDB", "/skills/mongodb.svg"],
      ["Redis", "/skills/redis.svg"],
      ["Kafka", "/skills/kafka.svg"],
      ["Socket.IO", "/skills/socket-io.png"],
    ],
  },
  {
    title: "Tools & infrastructure",
    items: [
      ["Git", "/skills/git.svg"],
      ["Docker", "/skills/docker.svg"],
      ["Kubernetes", "/skills/kubernetes.svg"],
      ["Azure", "/skills/azure.svg"],
      ["Firebase", "/skills/firebase.svg"],
    ],
  },
];

export default function Skills() {
  return (
    <section className="wrap section" id="skills">
      <SectionTitle index="02" label="Skills">
        My <span>toolkit.</span>
      </SectionTitle>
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
