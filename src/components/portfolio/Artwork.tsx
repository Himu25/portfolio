import { useId } from "react";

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
