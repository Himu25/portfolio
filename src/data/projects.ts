export interface Project {
  id: string;
  title: string;
  focus: string;
  headline: string;
  description: string;
  githubUrl: string;
  videoUrl?: string;
  url?: string;
  tags: string[];
  about: string;
}

const projects: Project[] = [
  {
    id: "shipgoods",
    title: "ShipGoods",
    focus: "Live tracking & voice AI",
    headline: "One trip, two ways to follow it",
    description:
      "I built a live tracking map and connected Ritu, a Hindi voice assistant, to the same trip data. Riders can ask when their driver will arrive.",
    url: "https://shipgoods-web.onrender.com/",
    videoUrl: "https://github.com/Himu25/ShipGoods/blob/main/docs/demo/shipgoods-live-tracking.mp4",
    githubUrl: "https://github.com/Himu25/ShipGoods",
    tags: [
      "Next.js",
      "Socket.IO",
      "Redis",
      "Sarvam AI",
      "Node.js",
      "MongoDB",
      "Leaflet",
      "Express.js",
      "Redux Toolkit",
      "Groq",
    ],
    about:
      "I built the booking and tracking screens in Next.js. Socket.IO and Redis deliver driver updates to the Leaflet map. Near pickup, Sarvam’s voice agent Ritu uses live trip data to answer questions in Hindi.",
  },
  {
    id: "ultrasound",
    title: "Himachal Ultrasound Portal",
    focus: "Healthcare & referrals",
    headline: "A referral that travels with the patient",
    description:
      "I built a shared referral system for public and private health centres in Himachal Pradesh. A single token follows each patient from referral to scan, with a record of every handoff.",
    githubUrl: "https://github.com/Himu25/Himachal_Govt_Ultrasound_management_portal",
    tags: ["Node.js", "Express.js", "MongoDB", "Passport.js", "Handlebars"],
    about:
      "I built separate workspaces for administrators, government health centres and private ultrasound centres. Passport.js handles sign-in. The portal uses one-time codes to confirm token changes and stores the referral history in MongoDB for reporting.",
  },
  {
    id: "bidkaro",
    title: "BidKaro",
    focus: "Auctions & concurrency",
    headline: "When two bids arrive at once",
    description:
      "I used a Redis lock for each auction so the server checks one bid at a time. Two people can bid at the same instant without overwriting each other’s offers.",
    githubUrl: "https://github.com/Himu25/BidKaro",
    tags: ["Svelte", "TypeScript", "Node.js", "Redis"],
    about:
      "I used a Redis lock for each listing. While holding the lock, the server checks the deadline and current price before it updates the highest bidder, bid history and price index.",
  },
  {
    id: "ticketing-app",
    title: "Tiknow",
    focus: "Event-driven services",
    headline: "Five minutes to hold a seat",
    description:
      "I built a ticket marketplace where a reservation expires if payment never arrives. A delayed job and NATS events coordinate the ticket, order and payment services.",
    githubUrl: "https://github.com/Himu25/Ticketing_app",
    tags: ["Next.js", "NATS", "Stripe", "TypeScript", "Docker", "Kubernetes"],
    about:
      "I split authentication, tickets, orders, expiration and payments into services that exchange NATS events. A delayed Bull job triggers expiration so an unpaid ticket can go back on sale.",
  },
  {
    id: "ai-blog",
    title: "AI Blog · IIIT Una",
    focus: "Publishing & generative AI",
    headline: "From a rough draft to a campus story",
    description:
      "I built a publishing platform for students at IIIT Una. I integrated Gemini into the editor so writers can try a headline or revise a paragraph without leaving their draft.",
    githubUrl: "https://github.com/Himu25/AIBlog-IIITU",
    url: "https://ai-blog-iiitu.vercel.app",
    tags: ["Next.js", "Gemini", "Prisma", "NextAuth", "MongoDB"],
    about:
      "I connected the editor to Gemini for writing suggestions and used NextAuth to manage sign-in. Prisma stores posts in MongoDB for the feed, category pages and popular posts.",
  },
];

export default projects;
