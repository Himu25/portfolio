// Two overlapping fans of curves leave the text area clear and meet below the portrait.
function strand(index: number) {
  const t = index / 20;
  return [
    `M -20 ${185 + 176 * t}`,
    `C 145 ${456 - 85 * t} 420 ${340 + 76 * t} 735 ${385 - 11 * t}`,
    `S 1000 ${33 + 393 * t} 1240 ${161 + 54 * t}`,
    `S 1420 ${134 - 255 * t} 1500 ${28 + 180 * t}`,
  ].join(" ");
}

export default function Stream() {
  return (
    <div className="stream" aria-hidden="true">
      <svg viewBox="0 0 1440 424" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="tide">
            <stop stopColor="#4ae6c6" stopOpacity=".36" />
            <stop offset=".13" stopColor="#37dcba" stopOpacity=".09" />
            <stop offset=".38" stopColor="#52dfd7" stopOpacity=".045" />
            <stop offset=".62" stopColor="#46edc8" stopOpacity=".31" />
            <stop offset=".78" stopColor="#56ffe0" stopOpacity=".08" />
            <stop offset="1" stopColor="#85cdfc" stopOpacity=".54" />
          </linearGradient>
          <linearGradient id="spark">
            <stop stopColor="#72eddb" stopOpacity=".7" />
            <stop offset=".17" stopColor="#72eddb" stopOpacity="0" />
            <stop offset=".45" stopColor="#72eddb" stopOpacity="0" />
            <stop offset=".64" stopColor="#95ffdf" />
            <stop offset="1" stopColor="#8edffd" />
          </linearGradient>
        </defs>
        {[0, 1].map((layer) => (
          <g key={layer} className="ribbon" stroke="url(#tide)" strokeWidth=".85">
            {Array.from({ length: layer ? 10 : 11 }, (_, j) => (
              <path key={j} d={strand(layer * 11 + j)} />
            ))}
            <path
              className="spark"
              d={strand(layer ? 16 : 4)}
              pathLength="100"
              stroke="url(#spark)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="0.25 0.45 2.8 96.5"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
