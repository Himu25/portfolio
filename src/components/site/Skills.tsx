import SectionTitle from "./SectionTitle";

import { assistants, groups } from "@/data/skills";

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
