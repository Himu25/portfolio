"use client";

import { useEffect } from "react";

export default function ErrorView({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
      void import("@sentry/nextjs").then(({ captureException }) => captureException(error));
    }
  }, [error]);
  return (
    <main
      style={{
        display: "grid",
        minHeight: "100vh",
        placeContent: "center",
        background: "#09090c",
        color: "#f3f2f6",
        padding: 24,
        textAlign: "center",
        fontFamily: "system-ui",
      }}
    >
      <h1 style={{ fontSize: 24 }}>Couldn’t load the portfolio</h1>
      <button
        style={{
          color: "#c5baff",
          marginTop: 16,
          textDecoration: "underline",
          cursor: "pointer",
          background: "none",
          border: 0,
        }}
        onClick={reset}
      >
        Try again
      </button>
    </main>
  );
}
