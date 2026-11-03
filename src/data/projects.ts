import { IProjectItem, ProjectType, RepoType } from "@/types";

const projects: IProjectItem[] = [
  {
    id: "shipgoods",
    title: "ShipGoods",
    description:
      "Full-stack logistics app: pixel-perfect Next.js booking & live-tracking UI, plus an LLM voice agent that talks to riders in Hindi.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    url: "https://drive.google.com/file/d/1o1PXLE25EkY2OdbgKqukt6VLeV8kNX3g/view",
    githubUrl: "https://github.com/Himu25/ShipGoods",
    tags: [
      "Next.js",
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Leaflet",
      "Socket.IO",
      "Groq LLM",
      "Node.js",
      "MongoDB",
      "Redis",
      "Kafka",
    ],
    about:
      "Built pixel-perfect, responsive booking, live-tracking and admin screens in Next.js, Tailwind CSS and Redux Toolkit, rendering routes and rotating driver markers on Leaflet maps from live Socket.IO updates. Built an LLM-powered AI voice agent that calls riders in-app when the driver is 5 km away and on arrival, answering ETA, driver and car-finder questions in Hindi via Groq function calling over 6 guarded tools. Scaled real-time tracking with the Socket.IO Redis adapter and a Kafka pipeline that streams validated locations into MongoDB, dropping GPS jumps over 5 km and matching bookings to drivers within 100 km.",
  },
  {
    id: "bidkaro",
    title: "BidKaro",
    description:
      "Real-time auction platform with secure authentication and smooth bidding flows.",
    icon: "/skills/svelte.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Himu25/BidKaro.git",
    url: "https://bid-karo.vercel.app",
    tags: ["Svelte", "TypeScript", "Node.js", "Redis"],
    about:
      "A real-time auction platform: live bid updates, secure authentication, and race-condition-safe bidding flows backed by Redis.",
  },
  {
    id: "ticketing-app",
    title: "Ticketing App",
    description:
      "Microservices ticketing platform with auth, ticket trading, and Stripe payments.",
    icon: "/skills/kubernetes.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Himu25/Ticketing_app",
    tags: ["Next.js", "TypeScript", "Docker", "Kubernetes", "Stripe", "NATS"],
    about:
      "A microservices-based ticket marketplace split into independent auth, tickets, orders, payments, and expiration services that communicate over a NATS event bus, each one containerized and orchestrated with Kubernetes/Skaffold.",
  },
  {
    id: "ai-blog",
    title: "AI Blog",
    description:
      "Blog platform with AI-generated content and secure NextAuth authentication.",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Himu25/AIBlog-IIITU",
    url: "https://ai-blog-iiitu.vercel.app",
    tags: ["Next.js", "Prisma", "MongoDB", "NextAuth"],
    screenshots: ["/images/projects/ai-blog.png"],
    about:
      "A blogging platform built for IIIT Una students, with category browsing, a trending/top-picks rail, and secure NextAuth-based login for publishing posts.",
  },
];

export default projects;
