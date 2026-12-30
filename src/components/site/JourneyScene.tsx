import type { Conditions } from "./weather";
import { Icon } from "@/components/portfolio/Icons";

const repeat = (count: number, draw: (i: number) => JSX.Element) =>
  Array.from({ length: count }, (_, i) => draw(i));

function Mountains() {
  return (
    <>
      <defs>
        <path
          id="pine"
          d="M0 0l-6 16 3-1-8 14 6-2-10 16 8-3-12 20 17-4v10h4V56l17 4L7 40l8 3L5 27l6 2-8-14 3 1Z"
        />
        <g id="peak">
          <path fill="#58749b" d="M-213 170-99 80-77 74-48 36-35 34 0 0 26 32 38 34 68 73 88 71 200 170Z" />
          <path fill="#b4cfdf" d="M-213 170-99 80-77 74-48 36-35 34 0 0-16 39-10 49-44 90-28 84-106 170Z" />
          <path
            fill="#e7f5fc"
            d="M-104 85-77 74-48 36-35 34 0 0 26 32 38 34 59 62 33 46 44 66 18 43 8 48-2 28-20 62-21 45-55 76-44 55-76 86-67 73Z"
          />
          <path
            fill="#819cba"
            d="M0 0 11 30 5 25 18 61 4 49 14 88-11 54-3 22-16 38ZM26 32 52 77 36 58 77 124 51 92 61 117 20 58 32 67 18 43 48 70Z"
          />
          <path fill="#385478" d="M-16 101 11 134 19 93 50 129 111 149 114 170-99 170Z" />
        </g>
      </defs>
      <use href="#peak" transform="translate(70 134) scale(.83)" opacity=".75" />
      <use href="#peak" transform="translate(428 119) scale(.9)" opacity=".75" />
      <use href="#peak" transform="translate(273 72) scale(1.13)" />
      <use href="#peak" transform="translate(157 130) scale(.8)" />
      <path fill="#a3c6db" opacity=".57" d="M-20 165Q56 192 170 179T500 166V260H-20Z" />
      <path
        fill="#3c6284"
        d="M-10 175 75 202 112 198 189 218 264 229 321 214 364 212 438 174 500 168V330H-10Z"
      />
      <path fill="#234764" d="M-10 194 66 225 112 220 245 254 354 237 502 194V326H-10Z" />
      {repeat(52, (i) => (
        <use
          key={i}
          href="#pine"
          transform={`translate(${i * 10 - 10} ${215 + 54 * Math.sin(i * 0.062) - ((i * 19) % 14)}) scale(${
            0.35 + (i % 4) * 0.08
          })`}
          fill="#16364c"
        />
      ))}
      <path fill="#abcadd" d="M-10 249Q149 230 253 273L480 212V360H0Z" />
      <g transform="translate(286 220)">
        <path d="M-52 12 6-18 58 12V52H-52Z" fill="#553d42" />
        <path d="M-60 16-24-24 24-24 59 16H2Z" fill="#788daf" />
        <path fill="#d6e8fb" d="M-65 15-27-29H31L66 12 60 18 26-17H-22L-54 20Z" />
        <path fill="#2e3448" d="M2 16 30-16 60 17V52H2Z" />
        <path
          d="M-42 25h9v14h-9zm18 0h10v14h-10zm42-11h8v11h-8zm14 0h8v11h-8zm-6 19h10v19H26z"
          fill="#ffd798"
        />
      </g>
      <path fill="#5984a4" d="M-15 270Q80 287 227 275T500 246V380H-15Z" />
      <path fill="#102537" d="M0 236Q160 314 283 291T500 222V380H0Z" />
      {repeat(19, (i) => (
        <use
          key={i}
          href="#pine"
          transform={`translate(${i * 28 - 12} ${
            273 - Math.pow((i - 9) / 9, 2) * 152 - ((i * 19) % 35)
          }) scale(${0.88 + Math.abs(i - 9) * 0.23})`}
          fill={i % 2 ? "#0b2134" : "#133249"}
        />
      ))}
    </>
  );
}

function IndiaGate() {
  return (
    <g transform="translate(237 106)">
      <path
        fill="#9f5344"
        d="M-68 170V55H-58V33H-65V20H-46V10H-28V-1H28V10H46V20H65V33H58V55H68V170H29V99A29 29 0 0 0-29 99V170Z"
      />
      <path fill="#f6bc7f" fillRule="evenodd" d="M-59 170V49H59V170H40V101A40 40 0 0 0-40 101V170Z" />
      <path fill="#fce1ad" d="M-69 16H69V23H-69ZM-63 48H63V54H-63ZM-33 0H33V8H-33Z" />
      <path stroke="#d98659" strokeWidth="6" d="M-64 117h34m60 0h34m-128 34h34m60 0h34" />
      <text
        textAnchor="middle"
        fill="#ffdea7"
        y="42"
        fontFamily="Georgia,serif"
        letterSpacing="4"
        fontSize="14"
      >
        INDIA
      </text>
      <path fill="#ae6748" d="M-79 163H-24V171H-79ZM24 163H79V171H24Z" />
    </g>
  );
}

function Bengaluru() {
  return (
    <g transform="translate(240 254)">
      <defs>
        <g id="dome">
          <path fill="#9c694e" d="M-26 0V-22Q-25-42 0-53 25-42 26-22V0Z" />
          <path fill="#ffd7a1" d="M-26-19Q-27-42 0-53Q-10-43-9-19ZM-30-20H30V-14H-30ZM-2-65H2V-48H-2Z" />
          {repeat(6, (i) => (
            <path key={i} fill="#ffd392" d={`M${i * 9 - 24} -12h4v12h-4Z`} />
          ))}
        </g>
      </defs>
      <path fill="#bc805c" d="M-170 14V-65H170V14ZM-53-65V-95H53V-65Z" />
      <use href="#dome" transform="translate(0 -94) scale(1.18)" />
      {[-144, -75, 75, 144].map((x) => (
        <use key={x} href="#dome" transform={`translate(${x} -66) scale(.66)`} />
      ))}
      <path fill="#ffdfab" d="M-179-68H179V-61H-179ZM-57-98H57V-91H-57ZM-171-34H171V-30H-171Z" />
      {repeat(25, (i) => (
        <path
          key={i}
          fill="#5a4753"
          d={`M${i * 13.4 - 165} -39v-12a4 4 0 0 1 8 0v12z m0 38v-19a4 4 0 0 1 8 0v19Z`}
        />
      ))}
      <path fill="#6b4b48" d="M-61 5V-69H61V5Z" />
      {repeat(9, (i) => (
        <rect key={i} fill="#ffe5bb" x={i * 13 - 56} y="-62" width="7" height="67" />
      ))}
      <path fill="#ffd9a5" d="M-67-65V-74L0-90 67-74V-65ZM-60 0H60L91 28H-91Z" />
      {repeat(5, (i) => (
        <path key={i} d={`M${-63 - i * 6} ${3 + i * 5}h${126 + i * 12}`} stroke="#a17261" strokeWidth="2" />
      ))}
    </g>
  );
}

function Towers() {
  return (
    <>
      {[84, 156, 244, 330, 405].map((x, i) => {
        const h = [123, 162, 104, 186, 138][i];
        return (
          <g key={x} transform={`translate(${x} ${270 - h})`}>
            <rect x="-28" y="0" width="56" height={h} fill="#253454" />
            <path fill="#5d7296" d={`M-28 0l38 -12v${h + 12}h-38z`} />
            <rect x="-25" width="49" height={h} fill="url(#windows)" />
            <path fill="none" stroke="#dfebff" strokeWidth="2" d={`M-28 ${h}V0l38-12V${h}`} />
          </g>
        );
      })}
      <path stroke="#313447" strokeWidth="10" d="M0 244H480M63 245V310M232 245V310M401 245V310" />
      <g className="metro">
        <rect fill="#d8dcec" x="70" y="214" width="220" height="25" rx="8" />
        <path stroke="#3b526a" strokeWidth="10" strokeDasharray="16 5" d="M79 224H288" />
        <path stroke="#d0564e" strokeWidth="3" d="M71 234H289" />
      </g>
    </>
  );
}

function Studio() {
  return (
    <>
      <path d="M82 0V303M395 0V303M0 90H480" stroke="#201d37" strokeWidth="12" />
      <path d="M0 255H480V360H0Z" fill="#30243c" />
      <rect
        x="139"
        y="142"
        width="196"
        height="116"
        rx="8"
        fill="#17192c"
        stroke="#726789"
        strokeWidth="3"
      />
      <rect x="149" y="152" width="176" height="96" rx="3" fill="#292b4a" />
      {repeat(8, (i) => (
        <path
          key={i}
          d={`M${164 + (i % 3) * 12} ${164 + i * 10}h${30 + ((i * 23) % 75)}`}
          stroke={["#b7acfb", "#ffd6b4", "#69e2c6"][i % 3]}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <path d="M140 255H334L360 273H114Z" fill="#787296" />
      <path d="M114 273H360" stroke="#413858" strokeWidth="6" />
      <path d="M65 207H106L101 253H71Z" fill="#e09265" />
      <path
        d="M94 208Q70 166 52 181T94 208M88 209Q117 158 123 187T88 209M87 206Q57 128 86 151T87 206"
        fill="#40786a"
      />
      <path d="M363 221H403L399 257H367Z" fill="#eee0ca" />
      <path d="M402 226C426 218 426 251 400 246" fill="none" stroke="#eee0ca" strokeWidth="6" />
    </>
  );
}

function Cityscape({ scene }: { scene: number }) {
  return (
    <>
      <defs>
        <pattern id="windows" width="11" height="13" patternUnits="userSpaceOnUse">
          <path d="M1 2h7v7H1Z" fill="#172743" />
          <path d="M1 2h7v2H1Z" fill="#ffdba8" />
        </pattern>
      </defs>
      {repeat(36, (i) => (
        <rect
          key={i}
          x={i * 14 - 10}
          y={185 + ((i * 47) % 54)}
          width={14 + (i % 4) * 5}
          height="138"
          fill={i % 2 ? "#384563" : "#45577c"}
          opacity=".65"
        />
      ))}
      {scene === 1 ? <IndiaGate /> : scene === 2 ? <Bengaluru /> : scene === 3 ? <Towers /> : <Studio />}
      {scene !== 4 && (
        <>
          <path d="M0 270H480V360H0Z" fill="#19273b" />
          <path d="M225 271H255L420 360H60Z" fill="#60536b" />
          <path d="M230 272 103 360M250 272 377 360" stroke="#ffc788" strokeWidth="2" />
          {repeat(24, (i) => (
            <circle
              key={i}
              cx={i < 12 ? i * 21 - 38 : i * 21 + 38}
              cy={294 - ((i * 17) % 22)}
              r={12 + Math.abs(11 - i) * 3.3}
              fill={i % 2 ? "#112f36" : "#183d40"}
            />
          ))}
          {[90, 150, 327, 389].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 1 || i === 2 ? 230 : 202})`}>
              <rect width="3" height="90" fill="#112035" />
              <circle cx="1" r="13" fill="#ffd697" opacity=".23" />
              <circle cx="1" r="5" fill="#ffe3ad" />
            </g>
          ))}
        </>
      )}
    </>
  );
}

function Sky({
  night,
  cloudy,
  rain,
  snow,
}: {
  night: boolean;
  cloudy: boolean;
  rain: boolean;
  snow: boolean;
}) {
  return (
    <>
      <defs>
        <linearGradient id="horizon" x2="0" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".69" stopColor="var(--horizon)" />
        </linearGradient>
        <radialGradient id="sunlight">
          <stop stopColor="#fff9e2" stopOpacity=".65" />
          <stop offset="1" stopColor="#fff9e2" stopOpacity="0" />
        </radialGradient>
        <path id="cloud" d="M0 20Q0 10 22 11C28-5 49-7 58 2Q86-36 115 4Q139-3 146 12Q176 11 185 20Z" />
      </defs>
      <rect width="480" height="360" fill="url(#horizon)" />
      {night &&
        repeat(54, (i) => (
          <circle
            key={i}
            cx={(i * 97) % 480}
            cy={(i * 41) % 185}
            r={(i % 3) * 0.45 + 0.45}
            fill="white"
            opacity=".7"
          />
        ))}
      <g opacity={rain || snow ? 0.25 : cloudy ? 0.62 : 1}>
        <circle fill="url(#sunlight)" cx="133" cy="91" r="97" />
        <circle fill={night ? "#eff6ff" : "#ffefd2"} cx="133" cy="91" r={night ? 23 : 31} />
      </g>
      <g className="cloud-drift" fill="#eef5ff" opacity={night ? 0.19 : cloudy ? 0.75 : 0.33}>
        <use href="#cloud" transform="translate(-53 101) scale(1.25 .68)" />
        <use href="#cloud" transform="translate(317 68) scale(.97 .72)" />
        {cloudy && (
          <>
            <use href="#cloud" transform="translate(75 48) scale(1.3 .95)" opacity=".7" />
            <use href="#cloud" transform="translate(174 120) scale(2 .9)" opacity=".56" />
            <use href="#cloud" transform="translate(-87 14) scale(1.35 1)" opacity=".57" />
          </>
        )}
      </g>
    </>
  );
}

// Two repeating layers keep the particles round at any card aspect ratio.
function Precipitation({ snow }: { snow: boolean }) {
  return (
    <svg className={snow ? "snowfall" : "rainfall"} width="100%" height="100%" aria-hidden="true">
      {[0, 1].map((layer) => (
        <g key={layer}>
          <defs>
            <pattern id={`fall-${layer}`} width="320" height="280" patternUnits="userSpaceOnUse">
              {repeat(layer ? 16 : 26, (i) => {
                const x = 8 + ((i * 113 + layer * 71 + i * i * 13) % 304);
                const y = 6 + ((i * 53 + layer * 31 + i * i * 7) % 252);
                return snow ? (
                  <circle
                    key={i}
                    fill="white"
                    cx={x}
                    cy={y}
                    r={(layer ? 1.45 : 0.65) + (i % 4) * 0.27}
                    opacity={0.4 + (i % 5) * 0.13}
                  />
                ) : (
                  <path
                    key={i}
                    d={`M${x} ${y}l-3 ${layer ? 16 : 10}`}
                    stroke="#e0f7ff"
                    opacity={layer ? 0.57 : 0.33}
                  />
                );
              })}
            </pattern>
          </defs>
          <rect
            className="weather-particles"
            x="-10%"
            y="-280"
            width="120%"
            height="100%"
            style={{ height: "calc(100% + 280px)" }}
            fill={`url(#fall-${layer})`}
          />
        </g>
      ))}
    </svg>
  );
}

export default function JourneyScene({
  scene,
  location,
  weather,
}: {
  scene: number;
  location: string;
  weather?: Conditions;
}) {
  const night = weather?.day === false;
  const sky = weather?.sky;
  // The Una chapter is a winter illustration. Keep the measured weather label independent.
  const snow = scene === 0 || sky === "Snow";
  const rain = !snow && (sky === "Rain" || sky === "Thunderstorms");
  const cloudy = snow || rain || sky === "Fog" || sky === "Overcast" || sky === "Partly cloudy";
  const temperature = weather?.temperature;
  const thermal =
    temperature === undefined ? "mild" : temperature < 16 ? "cool" : temperature >= 28 ? "warm" : "mild";
  const palette = night
    ? "night"
    : snow || rain || sky === "Fog" || sky === "Overcast"
    ? "cloudy"
    : thermal;
  return (
    <div className="postcard" data-palette={palette} data-thermal={thermal} data-scene={scene}>
      <div className="sky-frame">
        <svg className="landscape" viewBox="0 24 480 268" aria-hidden="true" preserveAspectRatio="none">
          <Sky {...{ night, cloudy, rain, snow }} />
          {scene === 0 ? <Mountains /> : <Cityscape scene={scene} />}
          {night && <rect width="480" height="360" fill="#151740" opacity=".36" />}
        </svg>
        <div className="weather-light" aria-hidden="true" />
        {cloudy && <div className="weather-haze" data-fog={sky === "Fog"} aria-hidden="true" />}
        <div className="weather-caption">
          <span>
            <Icon name="pin" size={14} />
            {location}
          </span>
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            title={
              weather
                ? "Weather from Open-Meteo · " +
                  new Date(weather.time).toLocaleTimeString("en-IN", {
                    timeZone: "Asia/Kolkata",
                    hour: "numeric",
                    minute: "2-digit",
                  }) +
                  " IST"
                : "Open-Meteo"
            }
          >
            {weather && (
              <strong>
                {temperature}°C · {sky}
              </strong>
            )}
            <small>Open-Meteo ↗</small>
          </a>
        </div>
      </div>
      {(rain || snow) && <Precipitation snow={snow} />}
    </div>
  );
}
