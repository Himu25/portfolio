import { IExperienceItem } from "@/types";

const experiences: IExperienceItem[] = [
  {
    designation: "Software Engineer I",
    company: "MAQ Software",
    startDate: "Jun 2025",
    endDate: "May 2026",
    isCurrentJob: false,
    location: "Noida, India (On-site)",
    shortDescription:
      "Frontend-focused engineer on a multi-tenant React monitoring dashboard — cut initial JS load 58% and kept 8 live pages flicker-free.",
    description: [
      "Reduced initial JavaScript load by 58% (205 kB → 87 kB gzipped) for a multi-tenant React monitoring dashboard with route-based code splitting using React.lazy, Suspense and error boundaries.",
      "Rendered 1.2M+ weekly telemetry events per tenant as at most 170 chart points (over 7,000× less data) by designing Recharts visualizations around server-side time bucketing, on a platform sized for 17M+ events/day.",
      "Delivered live, flicker-free dashboards across 8 pages with 30-second background auto-refresh via a reusable React data-fetching hook with AbortController cancellation, so stale responses never overwrite newer data.",
      "Eliminated unexpected logouts by cutting duplicate token refresh calls from 4–6 to 1 with in-memory access tokens and a shared silent-refresh flow on top of rotating refresh tokens.",
    ],
  },
  {
    designation: "Software Development Intern",
    company: "MobiGuest",
    startDate: "Nov 2023",
    endDate: "Dec 2024",
    isCurrentJob: false,
    location: "Bangalore, India (Remote)",
    shortDescription:
      "Built a 5-step React/Redux check-in flow, 30+ API integrations in Next.js and an OpenAI-powered QR page builder for hotels.",
    description: [
      "Reduced manual front-desk work by 60% by building a 5-step guest check-in flow in React.js and Redux (ID upload, room selection, preferences, payment) with form state persisted across steps.",
      "Integrated 30+ REST APIs into the Next.js hotel portal with proper error handling, reusable loading states and AbortController request cancellation, preventing stale responses when users switched screens.",
      "Built a drag-and-resize QR code builder with React-RND and the OpenAI API, letting hotels design branded digital menus and guest-service pages with AI-generated backgrounds.",
      "Improved production debuggability by migrating hotel business logic from Firebase Functions to Node.js REST APIs with JSON schema validation, standardized responses and structured logging.",
    ],
  },
  {
    designation: "Frontend Intern",
    company: "Nixon Bit",
    startDate: "Jul 2023",
    endDate: "Oct 2023",
    isCurrentJob: false,
    location: "Noida, India (Remote)",
    shortDescription:
      "Built the frontend for a law-enforcement CDR/IPDR analysis platform, from auth to geo-mapped case workflows.",
    description: [
      "Built the frontend architecture for a CDR analysis platform used by law enforcement, covering auth, case workflows, analysis views, and protected routing.",
      "Developed a CDR/IPDR file scanning pipeline that parses large multi-format call-detail CSVs into structured Redux datasets for analysis and geo mapping.",
      "Integrated REST APIs for authentication, case management, profile updates, and investigation search flows with Redux state handling.",
      "Implemented Formik + Yup validation across login, signup, profile, password, and case-creation forms to improve data accuracy.",
    ],
  },
];

export default experiences;
