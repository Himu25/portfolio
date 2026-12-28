import Artwork from "@/components/portfolio/Artwork";
import CaseStudy from "./CaseStudy";
import projects from "@/data/projects";
import type { CSSProperties, ReactNode } from "react";
import DashboardDemo from "./demos/DashboardDemo";
import CheckinDemo from "./demos/CheckinDemo";
import TrackingDemo from "./demos/TrackingDemo";

const shipment = projects.find((p) => p.id === "shipgoods")!;

type Num = { dt: string; dd: string };

function Project(props: {
  tint: string;
  soft: string;
  co: string;
  role: string;
  title: string;
  lede: string;
  art: ReactNode;
  children: ReactNode;
  nums: Num[];
  links?: ReactNode;
}) {
  const style = { "--tint": props.tint, "--tint-soft": props.soft } as CSSProperties;
  return (
    <article className="proj wrap" style={style}>
      <div className="proj-top">
        <div className="reveal">
          <p className="proj-co">
            {props.co} <span>{props.role}</span>
          </p>
          <h3 className="proj-h">{props.title}</h3>
          <p className="proj-lede">{props.lede}</p>
        </div>
        <div className="proj-art reveal" aria-hidden>
          {props.art}
        </div>
      </div>
      <div className="reveal">{props.children}</div>
      <div className="proj-foot reveal">
        <dl className="nums">
          {props.nums.map((n) => (
            <div key={n.dt}>
              <dt>{n.dt}</dt>
              <dd>{n.dd}</dd>
            </div>
          ))}
        </dl>
        <div className="proj-links">
          <CaseStudy company={props.co} />
          {props.links}
        </div>
      </div>
    </article>
  );
}

const ArtDashboard = (
  <svg viewBox="0 0 300 270" width="78%">
    <rect x="10" y="20" width="280" height="230" rx="22" fill="#fff" />
    <rect x="30" y="42" width="90" height="10" rx="5" fill="#0071e3" opacity=".9" />
    <rect x="30" y="60" width="140" height="8" rx="4" fill="#d2d2d7" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => {
      const h = [40, 62, 50, 88, 72, 110, 96, 130, 104, 120, 90, 140][k];
      return (
        <rect
          key={k}
          x={32 + k * 20}
          className="chart-column"
          style={{ animationDelay: `${k * 45}ms` }}
          y={226 - h}
          width="12"
          height={h}
          rx="4"
          fill="#0071e3"
          opacity={0.25 + k * 0.06}
        />
      );
    })}
  </svg>
);

const ArtCheckin = (
  <svg viewBox="0 0 300 270" width="78%">
    <rect x="70" y="10" width="160" height="250" rx="28" fill="#fff" />
    {[0, 1, 2, 3, 4].map((k) => (
      <rect
        key={k}
        x={90 + k * 25}
        y="34"
        width="20"
        height="5"
        rx="2.5"
        fill="#d9480f"
        opacity={k < 3 ? 1 : 0.25}
      />
    ))}
    <rect x="90" y="60" width="100" height="10" rx="5" fill="#1d1d1f" />
    {[0, 1, 2].map((k) => (
      <rect
        key={k}
        className="room-choice"
        style={{ animationDelay: `${k * 100}ms` }}
        x="90"
        y={86 + k * 46}
        width="120"
        height="36"
        rx="10"
        fill={k === 1 ? "#fdeee6" : "#f5f5f7"}
        stroke={k === 1 ? "#d9480f" : "none"}
        strokeWidth="2"
      />
    ))}
    <rect x="90" y="226" width="120" height="20" rx="10" fill="#1d1d1f" />
  </svg>
);

export default function Work() {
  return (
    <section className="work s-light" id="work">
      <div className="wrap work-intro reveal">
        <h2>
          See the work.
          <br />
          Try it yourself.
        </h2>
        <p>
          Explore three interactive examples from my work. They use sample data, simulated payments and
          scripted replies.
        </p>
      </div>

      <Project
        tint="#0071e3"
        soft="#e8f1fc"
        co="MAQ Software"
        role="Software Engineer I · 2025–26"
        title="Millions of events. One fast dashboard."
        lede="A single tenant could generate 1.2 million events in a week. I worked with server-side aggregation to turn them into about 170 chart points and split the React code by route to speed up the first visit."
        art={ArtDashboard}
        nums={[
          { dt: "58%", dd: "less initial JavaScript, 205 kB to 87 kB" },
          { dt: "7,000+", dd: "events represented by each hourly point on average" },
          { dt: "4–6 → 1", dd: "token refresh calls during simultaneous requests" },
        ]}
      >
        <DashboardDemo />
      </Project>

      <Project
        tint="#d9480f"
        soft="#fdeee6"
        co="MobiGuest"
        role="Software Development Intern · 2023–24"
        title="Check-in, minus the queue."
        lede="I built a five-step check-in flow with React and Redux. Guests can change a room or update a preference without having to enter their details again."
        art={ArtCheckin}
        nums={[
          { dt: "60%", dd: "less manual front-desk work" },
          { dt: "30+", dd: "REST APIs integrated into the Next.js portal" },
          { dt: "5", dd: "steps, with form state persisted across each" },
        ]}
      >
        <p className="try">
          <span className="try-dot" />
          Choose a sample ID and a room, then go back a step to see what the form remembers.
        </p>
        <div className="stage">
          <CheckinDemo />
        </div>
      </Project>

      <Project
        tint="#0f7b6c"
        soft="#e3f1ed"
        co="ShipGoods"
        role="Personal project · Next.js and Node.js"
        title="A driver on the map. A voice in Hindi."
        lede="Riders can track their driver on a live map. A voice assistant calls when the driver is five kilometres away and again at pickup, answering questions in Hindi using the latest trip data."
        art={<Artwork id="shipgoods" />}
        nums={[
          { dt: "6", dd: "guarded tools the voice agent can call" },
          { dt: "5 km", dd: "away, the agent calls the rider" },
          { dt: "100 km", dd: "radius for matching bookings to drivers" },
        ]}
        links={
          <>
            <a className="text-link" href={shipment.url} target="_blank" rel="noopener">
              Visit site ↗
            </a>
            <a className="text-link" href={shipment.videoUrl} target="_blank" rel="noreferrer">
              Watch video ↗
            </a>
            <a className="text-link" href={shipment.githubUrl} target="_blank" rel="noopener">
              View the code ↗
            </a>
          </>
        }
      >
        <p className="try">
          <span className="try-dot" />
          Start the trip and ask about the driver. Request a refund to see where the assistant hands off to
          support.
        </p>
        <div className="stage">
          <TrackingDemo />
        </div>
      </Project>
    </section>
  );
}
