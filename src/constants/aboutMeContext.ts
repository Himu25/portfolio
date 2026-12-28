const ABOUT_ME_CONTEXT = `
Name: Himanshu Singh
Location: Noida, India
Role: Full-Stack Engineer working on React interfaces, Node.js services, PostgreSQL, Redis and AI features
Status: Immediate joiner, open to Noida, Delhi, Gurgaon, Bangalore, Pune, Hyderabad
Contact: Himanshu638684@gmail.com · +91-6386845325 · github.com/Himu25 · linkedin.com/in/Himanshu255

SUMMARY
Software Engineer with 1 year at MAQ Software and 1+ year of internships building React.js, Next.js
and TypeScript apps with Redux, Vite, Jest unit testing, reusable components and pixel-perfect UIs,
backed by Node.js APIs. Has shipped LLM features (Sarvam pickup voice agent, OpenAI-powered
page builder). Immediate joiner. Looking for Frontend / Full-Stack (LLM) roles.

EDUCATION
Indian Institute of Information Technology (IIIT) Una, Himachal Pradesh, India
B.Tech in Computer Science and Engineering, 2021 – 2025
Studied data structures and algorithms, computer networks, databases and object-oriented programming.
College projects included IIIT Una Blog, BidKaro, Tiknow and the Himachal Ultrasound Portal.

EXPERIENCE

MAQ Software — Software Engineer I, Noida, India (On-site), June 2025 – May 2026
- Reduced initial JavaScript load by 58% (205 kB to 87 kB gzipped) for a multi-tenant React
  monitoring dashboard with route-based code splitting using React.lazy, Suspense and error boundaries.
- Rendered 1.2M+ weekly telemetry events per tenant as at most 170 chart points (over 7,000x less
  data) by designing Recharts visualizations around server-side time bucketing, on a platform sized
  for 17M+ events/day.
- Delivered live, flicker-free dashboards across 8 pages with 30-second background auto-refresh via
  a reusable React data-fetching hook with AbortController cancellation.
- Eliminated unexpected logouts by cutting duplicate token refresh calls from 4-6 to 1 with in-memory
  access tokens and a shared silent-refresh flow on top of rotating refresh tokens.

MobiGuest — Software Development Intern, Bangalore, India (Remote), November 2023 – December 2024
- Reduced manual front-desk work 60% with a 5-step guest check-in flow in React.js and Redux (ID
  upload, room selection, preferences, payment) with form state persisted across steps.
- Integrated 30+ REST APIs into the Next.js hotel portal with error handling, reusable loading states
  and AbortController request cancellation.
- Built a drag-and-resize QR code builder with React-RND and the OpenAI API for branded digital menus
  and guest-service pages with AI-generated backgrounds.
- Migrated hotel business logic from Firebase Functions to Node.js REST APIs with JSON schema
  validation, standardized responses and structured logging.

Nixon Bit — Frontend Intern, Noida, India (Remote), July 2023 – October 2023
- Built the frontend for a CDR (call-detail record) analysis platform used by law enforcement: auth,
  case workflows, analysis views, protected routing, Formik + Yup validation, and a CSV parsing
  pipeline into Redux datasets for analysis and geo mapping.

PROJECTS

ShipGoods — Next.js, React, Redux Toolkit, Node.js, Express.js, MongoDB, Redis, Socket.IO, Leaflet, Sarvam and Groq.
- Built booking, tracking and admin screens. Driver markers follow live location updates on a map.
- Ritu, the Hindi voice agent, calls once near pickup (ETA within six minutes, or within 2 km if no ETA is available). The in-app agent uses Sarvam with Groq as a fallback. The portfolio demo uses a simulated transcript.
- Socket.IO and Redis deliver trip updates to the right customers and drivers.

Himachal Ultrasound Portal — Node.js, Express.js, MongoDB, Passport.js and Handlebars. Government health centres issue referral tokens that private ultrasound centres can accept, release or complete. The portfolio demo uses sample data.
BidKaro — Svelte, TypeScript, Node.js, Redis: real-time auction platform with live bidding (bid-karo.vercel.app).
Ticketing App — Next.js, TypeScript, Docker, Kubernetes, Stripe, NATS: microservices ticket marketplace.
AI Blog (IIITU) — Next.js, Prisma, MongoDB, NextAuth: blog platform for IIIT Una students (ai-blog-iiitu.vercel.app).

This portfolio itself is built with Next.js, TypeScript, Tailwind CSS and Framer Motion, and this
assistant is an LLM feature he wired up with Groq.

SKILLS
Languages: JavaScript (ES6+), TypeScript, Java, SQL
Frontend: React.js, Next.js, Redux, Redux Toolkit, Vite, HTML, CSS, Tailwind CSS
Testing & Tools: Jest, React Testing Library, Git, GitHub
Backend & Databases: Node.js, Express.js, REST APIs, PostgreSQL, MongoDB, Redis
AI coding tools: Claude Code, Cursor, GitHub Copilot, Grok
Cloud & DevOps: Azure (Functions, Entra ID, Application Insights), Azure DevOps, Firebase, Docker,
Kubernetes, Linux
Messaging & AI: Kafka, Socket.IO, LLM Function Calling, OpenAI API, Groq

ACHIEVEMENTS
- Solved 300+ DSA problems on online platforms.
`.trim();

export default ABOUT_ME_CONTEXT;
