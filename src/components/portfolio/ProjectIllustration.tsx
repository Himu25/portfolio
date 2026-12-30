import { useId } from "react";
import { Icon } from "./Icons";

function LiveRoute() {
  const streets = useId();
  const path =
    "M74 174 135 126Q139 123 145 123H224Q231 123 236 118L292 67Q296 63 302 63H402Q410 63 416 68L483 115";
  return (
    <>
      <defs>
        <pattern
          id={streets}
          width="154"
          height="116"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-19)"
        >
          <path
            d="M0 0H154V116H0ZM0 58H154M32 0V116M80 0V58M117 58V116M32 29H154M0 90H117"
            stroke="#797893"
            strokeOpacity=".22"
            strokeWidth="2"
            fill="none"
          />
          <path d="M37 34H75V53H37ZM121 62H150V112H121Z" fill="#5a9789" opacity=".14" />
        </pattern>
      </defs>
      <path fill={`url(#${streets})`} d="M0 0H560V224H0Z" />
      <path
        d="M358 -30C343 63 386 73 322 113S241 205 251 265"
        fill="none"
        stroke="#283d55"
        strokeWidth="29"
      />
      <path
        d="M-5 74 135 126 178 240M68 -6 141 43 316 49 447 149 591 76M-9 189 106 178 326 105 442 206 570 217M244 -8 247 93 188 183 178 238"
        fill="none"
        stroke="#494758"
        strokeWidth="5"
        opacity=".65"
      />
      <path d={path} stroke="#100f1e" strokeWidth="9" fill="none" />
      <path d={path} stroke="#bcafff" strokeWidth="4" fill="none" strokeLinejoin="round" />
      <path
        d={path}
        stroke="#fff"
        strokeDasharray="10 144"
        strokeWidth="4"
        fill="none"
        className="work-flow"
      />
      <circle cx="74" cy="174" r="8" fill="#201946" stroke="#c3b7ff" strokeWidth="4" />
      <g transform="translate(483 113)">
        <ellipse rx="18" ry="7" fill="#74efce" opacity=".3" />
        <path d="M0 0C-5-9-18-21-18-32a18 18 0 1 1 36 0C18-21 5-9 0 0" fill="#78eed1" />
        <circle cy="-32" r="6" fill="#173c37" />
      </g>
      <g transform="translate(224 123)">
        <circle r="36" fill="#ae9eff33" stroke="#cbb8ff66" />
        <circle r="22" fill="#b9aaff" stroke="#eee8ff" strokeWidth="2" />
        <g transform="translate(-12,-12)" color="#24194c">
          <Icon name="truck" size={24} />
        </g>
      </g>
      <g transform="translate(333 157)">
        <rect width="188" height="43" rx="21.5" fill="#100f1f" stroke="#726695" />
        <text x="19" y="27" fill="#f0eaff" fontSize="16" fontWeight="550">
          Shubh
        </text>
        {[3, 8, 15, 9, 5, 19, 26, 12, 16, 7, 3, 10, 18, 24, 16, 8, 13, 6, 3].map((h, i) => (
          <rect
            key={i}
            className="work-wave"
            style={{ animationDelay: -i * 0.31 + "s" }}
            x={78 + i * 5.25}
            y={21.5 - h / 2}
            width="3"
            height={h}
            rx="1.5"
            fill="#a794ff"
          />
        ))}
      </g>
    </>
  );
}

function Referrals() {
  return (
    <>
      <g stroke="#5ddade" fill="none">
        <circle cx="280" cy="103" r="80" opacity=".13" />
        <circle cx="280" cy="103" r="92" opacity=".1" />
        <path d="M98 103H462" opacity=".35" strokeWidth="2" strokeDasharray="5 5" />
        <path className="work-flow" d="M98 103H462" strokeWidth="3" strokeDasharray="12 144" />
      </g>
      {[98, 462].map((x, i) => (
        <g transform={`translate(${x} 103)`} key={x}>
          <circle r="35" fill="#112a36" stroke="#387b8a" />
          <g stroke="#92e7f1" strokeWidth="2.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
            {i === 0 ? (
              <path d="M-14 16V-15H14V16H-14ZM-5 16V7H5V16M0-10V0M-5-5H5" />
            ) : (
              <path d="M-18-9H18V12H-18ZM-12 2H-5L0-5L5 7L9 2H13M0-9V-15M-5-15H5M-12 12V16M12 12V16" />
            )}
          </g>
          <text textAnchor="middle" y="64" fill="#b5d4de" fontSize="16">
            {i === 0 ? "Health centre" : "Scan centre"}
          </text>
        </g>
      ))}
      <g transform="translate(220 48)">
        <rect x="7" y="6" width="120" height="124" rx="11" fill="#28677a" transform="rotate(7 60 62)" />
        <rect width="120" height="124" rx="11" fill="#c0eff5" />
        <path d="M19 25H48M19 36H67" stroke="#6097a5" strokeWidth="4" strokeLinecap="round" />
        <text x="17" y="71" fontFamily="var(--mono)" fontSize="20" fontWeight="650" fill="#153646">
          HP–0248
        </text>
        <path d="M1 84H119" stroke="#80a9bc" strokeDasharray="4 4" />
        <path d="M19 103H60" stroke="#6599a8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="95" cy="102" r="13" fill="#197b7b" />
        <path d="m89 102 4 4 8-9" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </>
  );
}

function AuctionLock() {
  return (
    <>
      {[-1, 1].map((sign, i) => (
        <g key={sign}>
          <path
            d={`M120 ${112 + sign * 47}H181Q198 ${112 + sign * 47} 212 ${112 + sign * 22}T263 112`}
            stroke="#836faa"
            strokeWidth="2"
            fill="none"
          />
          <g transform={`translate(89 ${112 + sign * 47})`}>
            <rect x="-45" y="-22" width="90" height="44" rx="10" fill="#231d37" stroke="#8e77bc" />
            <text y="6" fill="#e3d4ff" fontSize="17" textAnchor="middle">
              Bid {i ? "B" : "A"}
            </text>
          </g>
        </g>
      ))}
      <path d="M280 112H414" stroke="#c8b0ff" strokeWidth="2" />
      <path d="M280 112H414" stroke="#fff" strokeWidth="3" strokeDasharray="12 144" className="work-flow" />
      <circle cx="280" cy="112" r="74" stroke="#b495fc" fill="#a885fe" opacity=".07" />
      <circle cx="280" cy="112" r="56" stroke="#7757ba" fill="#241947" />
      <path d="M265 108v-10a15 15 0 0 1 30 0v10" stroke="#dacaff" fill="none" strokeWidth="6" />
      <rect x="255" y="104" width="50" height="36" rx="7" fill="#c5aaff" />
      <path d="M280 118v8" stroke="#2e1d53" strokeWidth="6" strokeLinecap="round" />
      <text x="280" y="198" textAnchor="middle" fill="#d6c5ff" fontSize="16">
        Redis lock
      </text>
      <g transform="translate(458 112)">
        <circle r="43" fill="#212032" stroke="#88789a" />
        <path
          d="M-23 17H24M-22 9L-8-6L2 2L22-17M11-17H22V-6"
          stroke="#94e4c9"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text y="71" textAnchor="middle" fill="#b7decf" fontSize="16">
          Top bid
        </text>
      </g>
    </>
  );
}

function SeatHold() {
  return (
    <>
      <g transform="translate(39 19) rotate(-8 100 90)">
        <path d="M0 8Q105-7 218 8" stroke="#edbc89" strokeWidth="4" fill="none" strokeLinecap="round" />
        {Array.from({ length: 66 }, (_, i) => {
          const x = i % 11;
          return (
            <rect
              key={i}
              x={x * 20}
              y={25 + Math.floor(i / 11) * 24 + Math.abs(x - 5) * 1.7}
              width="14"
              height="15"
              rx="4"
              fill={i === 29 ? "#ffce87" : i % 7 < 2 ? "#392938" : "#895d52"}
              stroke={i === 29 ? "#fff4c8" : "#d8a29755"}
            />
          );
        })}
      </g>
      <path
        d="M186 102H285Q312 102 312 125H362"
        stroke="#ffcc8d"
        strokeDasharray="4 5"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(402 112)">
        <circle r="84" fill="#f4af7211" />
        <circle r="70" stroke="#523946" strokeWidth="5" fill="#251c27" />
        <circle
          r="70"
          fill="none"
          stroke="#ffc483"
          strokeWidth="5"
          strokeDasharray="346 440"
          transform="rotate(-90)"
          strokeLinecap="round"
        />
        <text y="5" textAnchor="middle" fontFamily="var(--mono)" fill="#ffe5c6" fontSize="31">
          05:00
        </text>
        <text y="29" textAnchor="middle" fill="#d5ab9e" fontSize="15">
          Seat hold
        </text>
      </g>
    </>
  );
}

function CollegeBlog() {
  return (
    <>
      <circle cx="411" cy="75" r="42" fill="#ecc199" />
      <path d="M0 110 106 63 167 92 249 29 365 119 466 68 560 109V224H0Z" fill="#516a87" />
      <path d="M0 156 164 74 277 160 409 94 490 130 560 84V224H0Z" fill="#37506c" />
      <path d="M0 184 88 128 177 146 331 111 461 165 560 122V224H0Z" fill="#253952" />
      <path d="M0 158Q156 133 316 186T560 146V224H0Z" fill="#142538" />
      <g transform="translate(84 37) rotate(-5 119 86)">
        <rect width="240" height="166" fill="#101525" opacity=".95" rx="12" stroke="#8496af" />
        <text x="22" y="45" fill="#f5e4d3" fontFamily="Georgia,serif" fontSize="25">
          Stories from Una
        </text>
        <path d="M24 69H208M24 85H173M24 101H198" stroke="#6c7b91" strokeWidth="5" strokeLinecap="round" />
        <path d="M24 122H141" stroke="#a7b9f8" strokeWidth="5" strokeLinecap="round" />
        <path d="M149 112V132" stroke="#e0e9ff" strokeWidth="2" />
        <g transform="translate(191 103)" color="#c7cdfd">
          <Icon name="sparkle" size={29} />
        </g>
      </g>
    </>
  );
}

export default function ProjectIllustration({ id }: { id: string }) {
  const Scene = {
    shipgoods: LiveRoute,
    ultrasound: Referrals,
    bidkaro: AuctionLock,
    "ticketing-app": SeatHold,
    "ai-blog": CollegeBlog,
  }[id];
  if (!Scene) return null;
  return (
    <svg className="work-art" data-scene={id} viewBox="0 0 560 224" aria-hidden="true">
      <Scene />
    </svg>
  );
}
