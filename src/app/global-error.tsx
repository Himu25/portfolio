"use client";

import ErrorView from "./error";

export default function GlobalError(props: Parameters<typeof ErrorView>[0]) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <ErrorView {...props} />
      </body>
    </html>
  );
}
