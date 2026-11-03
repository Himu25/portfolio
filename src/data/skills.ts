import { ISkillListItem, SkillLevel } from "@/types";

const skills: ISkillListItem[] = [
  {
    title: "Frontend",
    items: [
      { title: "React.js", level: SkillLevel.Expert, icon: "/skills/react.svg" },
      { title: "Next.js", level: SkillLevel.Expert, icon: "/skills/nextjs.png" },
      { title: "Redux / RTK", level: SkillLevel.Expert, icon: "/skills/redux.svg" },
      { title: "Tailwind CSS", level: SkillLevel.Expert, icon: "/skills/tailwind-css.svg" },
      { title: "Vite", level: SkillLevel.Intermediate },
      { title: "HTML", level: SkillLevel.Expert, icon: "/skills/html.svg" },
      { title: "CSS", level: SkillLevel.Expert, icon: "/skills/css.svg" },
    ],
  },
  {
    title: "Languages",
    items: [
      { title: "JavaScript", level: SkillLevel.Expert, icon: "/skills/javascript.svg" },
      { title: "TypeScript", level: SkillLevel.Expert, icon: "/skills/typescript.svg" },
      { title: "Java", level: SkillLevel.Intermediate, icon: "/skills/java.svg" },
      { title: "SQL", level: SkillLevel.Intermediate, icon: "/skills/mysql.svg" },
    ],
  },
  {
    title: "AI & LLMs",
    items: [
      { title: "LLM Function Calling", level: SkillLevel.Intermediate },
      { title: "OpenAI API", level: SkillLevel.Intermediate },
      { title: "Groq", level: SkillLevel.Intermediate },
    ],
  },
  {
    title: "Testing & Tools",
    items: [
      { title: "Jest", level: SkillLevel.Intermediate },
      { title: "React Testing Library", level: SkillLevel.Intermediate },
      { title: "Git", level: SkillLevel.Expert, icon: "/skills/git.svg" },
      { title: "GitHub", level: SkillLevel.Expert, icon: "/skills/github.svg" },
    ],
  },
  {
    title: "Backend & Real-time",
    items: [
      { title: "Node.js", level: SkillLevel.Intermediate, icon: "/skills/nodejs.svg" },
      { title: "REST APIs", level: SkillLevel.Expert, icon: "/skills/rest-api.svg" },
      { title: "MongoDB", level: SkillLevel.Intermediate, icon: "/skills/mongodb.svg" },
      { title: "Redis", level: SkillLevel.Intermediate, icon: "/skills/redis.svg" },
      { title: "Socket.IO", level: SkillLevel.Intermediate, icon: "/skills/socket-io.png" },
      { title: "Kafka", level: SkillLevel.Beginner, icon: "/skills/kafka.svg" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { title: "Azure", level: SkillLevel.Intermediate, icon: "/skills/azure.svg" },
      { title: "Firebase", level: SkillLevel.Intermediate, icon: "/skills/firebase.svg" },
      { title: "Docker", level: SkillLevel.Intermediate, icon: "/skills/docker.svg" },
      { title: "Kubernetes", level: SkillLevel.Beginner, icon: "/skills/kubernetes.svg" },
      { title: "Linux", level: SkillLevel.Intermediate, icon: "/skills/ubuntu.png" },
    ],
  },
];

export default skills;
