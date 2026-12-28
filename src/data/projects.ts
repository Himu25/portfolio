import { IProjectItem, ProjectType, RepoType } from "@/types";

const projects: IProjectItem[] = [
  {
    id: "shipgoods",
    title: "ShipGoods",
    description:
      "Track a delivery on a live map and ask a Hindi voice assistant when the driver will arrive.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    videoUrl: "https://drive.google.com/file/d/1o1PXLE25EkY2OdbgKqukt6VLeV8kNX3g/view?usp=sharing",
    githubUrl: "https://github.com/Himu25/ShipGoods",
    tags: [
      "Next.js",
      "Socket.IO",
      "Groq",
      "Node.js",
      "Kafka",
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Leaflet",
      "MongoDB",
      "Redis",
    ],
    about:
      "I built the booking and tracking screens in Next.js. Leaflet follows driver locations from Socket.IO, while Kafka carries validated GPS updates to MongoDB. The Hindi voice agent uses Groq tool calls to look up trip details.",
  },
  {
    id: "ultrasound",
    title: "Himachal Ultrasound Portal",
    description:
      "Government health centres in Himachal Pradesh can refer patients to private ultrasound centres and track each referral with a token.",
    icon: "/skills/nodejs.svg",
    repoType: RepoType.Public,
    githubUrl: "https://github.com/Himu25/Himachal_Govt_Ultrasound_management_portal",
    tags: ["Node.js", "Express.js", "MongoDB", "Passport.js", "Handlebars"],
    about:
      "I built separate workspaces for administrators, government health centres and private ultrasound centres. Passport.js handles sign-in. The portal uses one-time codes to confirm token changes and stores the referral history in MongoDB for reporting.",
  },
  {
    id: "bidkaro",
    title: "BidKaro",
    description: "Bid on auction listings, follow price changes and review the bid history for each item.",
    icon: "/skills/svelte.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Himu25/BidKaro",
    tags: ["Svelte", "TypeScript", "Node.js", "Redis"],
    about:
      "I used a Redis lock for each listing. While holding the lock, the server checks the deadline and current price before it updates the highest bidder, bid history and price index.",
  },
  {
    id: "ticketing-app",
    title: "Tiknow",
    description:
      "List tickets for sale, reserve a seat for five minutes and complete checkout with Stripe.",
    icon: "/skills/kubernetes.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Himu25/Ticketing_app",
    tags: ["Next.js", "TypeScript", "Docker", "Kubernetes", "Stripe", "NATS"],
    about:
      "I split authentication, tickets, orders, expiration and payments into services that exchange NATS events. A delayed Bull job triggers expiration so an unpaid ticket can go back on sale.",
  },
  {
    id: "ai-blog",
    title: "AI Blog · IIIT Una",
    description: "Draft and publish stories for IIIT Una with AI suggestions for titles and article text.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Himu25/AIBlog-IIITU",
    url: "https://ai-blog-iiitu.vercel.app",
    tags: ["Next.js", "Gemini", "Prisma", "NextAuth", "MongoDB"],
    screenshots: ["/images/projects/ai-blog.png"],
    about:
      "I connected the editor to Gemini for writing suggestions and used NextAuth to manage sign-in. Prisma stores posts in MongoDB for the feed, category pages and popular posts.",
  },
];

export default projects;
