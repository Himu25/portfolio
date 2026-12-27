const paths = {
  upRight: "M5 19 19 5M6 5h13v13",
  down: "M12 3v18m-7-7 7 7 7-7",
  right: "M3 12h18m-7-7 7 7-7 7",
  up: "M12 21V3M5 10l7-7 7 7",
  download: "M12 2v13m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
  mail: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zM2 6l10 7L22 6",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0zM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  menu: "M3 7h18M3 17h18",
  close: "M5 5l14 14M5 19 19 5",
  copy: "M9 9h12v12H9zM4 15H3V3h12v1",
  check: "m4 12 5 5L20 6",
  play: "M9 7v10l8-5zM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  truck:
    "M2 17V5h13v12H8m7-9h4l3 5v4h-2m-5 0h1M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  gavel: "m5 7 7-5 6 8-7 5zM4 8l8-6m-2 14 9-7m-4 4 6 8M2 21h10",
  ticket: "M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zm13 0v2m0 4v2m0 4v2",
  pen: "m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4",
  plus: "M5 12h14M12 5v14",
};

export function Icon({ name, size = 19 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#about" aria-label="Himanshu Singh, home">
      <svg width="44" height="36" viewBox="0 0 48 36" fill="currentColor" aria-hidden="true">
        <path d="M9 3h7l-3.5 12h8L24 3h7l-9 30h-7l3.5-12h-8L7 33H0z" />
        <path d="M34 3h14l-2 6H34l-1.8 6h7.3q5.5 0 4 5l-2.4 8Q39.6 33 34 33h-9l1.8-6h8l1.8-6H29q-5 0-3.4-5L28 8q1.5-5 6-5Z" />
      </svg>
      Himanshu Singh
    </a>
  );
}
