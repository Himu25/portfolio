import { useId } from "react";
import { Icon } from "./Icons";

const routePoints = [
  [89, 163],
  [156, 112],
  [259, 112],
  [351, 54],
];

export function TrackingMap({ step = 2 }: { step?: number }) {
  const streets = useId();
  return (
    <svg viewBox="0 0 440 210" className="map" aria-hidden="true">
      <defs>
        <pattern
          id={streets}
          width="95"
          height="92"
          patternTransform="rotate(-20)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="95" height="92" fill="#edf1eb" />
          <path
            fill="none"
            d="M0 0H95V92H0ZM35 0V92m29-50v50M0 42H95M35 21h60M0 68h35"
            stroke="#fff"
            strokeWidth="4"
          />
          <path fill="#d6e9d9" d="M40 48h18v38H40z" />
        </pattern>
      </defs>
      <rect width="440" height="210" fill={`url(#${streets})`} />
      <path d="M240 -10Q270 35 238 86T238 216" fill="none" stroke="#b3ddf0" strokeWidth="20" />
      <path
        d="M4 -20 155 110 198 224M-5 63 136 76 255 174 461 90M285 -20 362 121 459 170"
        stroke="white"
        strokeWidth="8"
        fill="none"
      />
      <path
        d="M89 163 156 112H259L351 54"
        stroke="white"
        strokeWidth="11"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M89 163 156 112H259L351 54"
        stroke="#048a66"
        strokeWidth="6"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="89" cy="163" r="8" fill="white" stroke="#047458" strokeWidth="5" />
      <path fill="#0d322b" d="M351 57c-6-9-17-16-17-28a17 17 0 0 1 34 0c0 12-11 19-17 28Z" />
      <circle cx="351" cy="29" r="7" fill="white" />
      <g
        style={{
          transform: `translate(${routePoints[step][0]}px, ${routePoints[step][1]}px)`,
          transition: "transform .65s ease",
        }}
      >
        <circle r="26" fill="#058963" opacity=".18" />
        <circle r="18" fill="#04795d" stroke="white" strokeWidth="3" />
        <g transform="translate(-10 -10) scale(.83)" color="white">
          <Icon name="truck" size={24} />
        </g>
      </g>
    </svg>
  );
}

export function Headphones() {
  const id = useId();
  return (
    <svg viewBox="0 0 215 210" aria-hidden="true" className="headphones">
      <defs>
        <linearGradient id={id + "metal"} x1="0" x2="1" y1="0" y2="0.65">
          <stop stopColor="#575563" />
          <stop offset=".26" stopColor="#e9e9f3" />
          <stop offset=".6" stopColor="#aaa9bd" />
          <stop offset="1" stopColor="#615f76" />
        </linearGradient>
        <linearGradient id={id + "leather"}>
          <stop stopColor="#171725" />
          <stop offset=".6" stopColor="#464454" />
          <stop offset="1" stopColor="#11111b" />
        </linearGradient>
        <radialGradient id={id + "cup"} cx=".27" cy=".16" r=".9">
          <stop stopColor="#767481" />
          <stop offset=".68" stopColor="#353544" />
          <stop offset="1" stopColor="#191925" />
        </radialGradient>
      </defs>
      <g transform="rotate(-19 110 106)">
        <path d="M39 140C-5 -17 220 -17 174 140" fill="none" stroke={`url(#${id}metal)`} strokeWidth="13" />
        <path
          d="M35 101C35 -1 182 -1 178 101"
          fill="none"
          stroke={`url(#${id}leather)`}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path d="M27 94C31 -5 180 -5 184 94" fill="none" stroke="#81808c" strokeWidth="2" />
        {[false, true].map((right) => (
          <g key={String(right)} transform={right ? "translate(212) scale(-1 1)" : ""}>
            <g transform="rotate(-18 57 150)">
              <rect
                x="48"
                y="107"
                width="38"
                height="87"
                rx="18"
                fill={`url(#${id}leather)`}
                stroke="#11111b"
                strokeWidth="2"
              />
              <rect x="29" y="107" width="36" height="86" rx="17" fill={`url(#${id}metal)`} />
              <rect
                x="18"
                y="113"
                width="40"
                height="74"
                rx="19"
                fill={`url(#${id}cup)`}
                stroke="#555464"
                strokeWidth="1.5"
              />
              <rect
                x="21"
                y="116"
                width="34"
                height="68"
                rx="17"
                fill="none"
                stroke="#878691"
                strokeOpacity=".35"
              />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Artwork({ id }: { id: string }) {
  return (
    <div className={"art " + id} aria-hidden="true">
      <div className="mock">
        {id === "shipgoods" && (
          <>
            <div className="mockhead">
              <Icon name="truck" /> ShipGoods <small>Track shipment</small>
            </div>
            <TrackingMap />
            <div className="eta">
              <i />
              In transit <b>12 min away</b>
            </div>
          </>
        )}
        {id === "ultrasound" && (
          <>
            <div className="mockhead">
              <Icon name="plus" /> Ultrasound referrals <small>Health centre</small>
            </div>
            <div className="referral-slip">
              <small>REFERRAL TOKEN</small>
              <b>HP–0248</b>
              <span>Accepted</span>
              <div className="referral-route">
                <div>
                  <i />
                  Issued
                </div>
                <div>
                  <i />
                  Accepted
                </div>
                <div>
                  <i />
                  Completed
                </div>
              </div>
            </div>
          </>
        )}
        {id === "bidkaro" && (
          <>
            <div className="mockhead">
              <Icon name="gavel" /> BidKaro <small>Live auction</small>
            </div>
            <div className="auction">
              <Headphones />
              <div>
                <b>Studio Headphones</b>
                <small>Current bid</small>
                <strong>₹8,500</strong>
                <span>Place bid</span>
              </div>
            </div>
          </>
        )}
        {id === "ticketing-app" && (
          <>
            <div className="mockhead">
              <Icon name="ticket" /> Tiknow <small>My tickets</small>
            </div>
            <div className="pass">
              <div>
                ADMIT ONE<strong>Indie Nights</strong>
                <span>Delhi · Main stage</span>
              </div>
              <b />
            </div>
          </>
        )}
        {id === "ai-blog" && (
          <>
            <div className="mockhead">
              <Icon name="pen" /> IIITU Blog <small>Writing assistant ✦</small>
            </div>
            <div className="post">
              <small>CAMPUS JOURNAL</small>
              <b>
                A semester in
                <br />
                the hills of Una
              </b>
              <hr />
              <hr />
              <hr />
            </div>
            <svg viewBox="0 0 180 170" className="hills">
              <rect width="180" height="170" fill="#f2e6ce" />
              <circle cx="110" cy="53" r="32" fill="#e89753" />
              <path d="M0 84 38 40 93 91 156 60 180 78V170H0" fill="#90b5ac" />
              <path d="M0 64 75 120 157 78 180 93V170H0" fill="#578384" />
              <path d="M0 142 51 120 89 135 180 98V170H0" fill="#174a48" />
            </svg>
          </>
        )}
      </div>
    </div>
  );
}
