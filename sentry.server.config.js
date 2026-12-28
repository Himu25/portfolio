import * as Sentry from "@sentry/nextjs";

// Keep chat requests and their upstream spans out of error reports.
function excludeChat(event) {
  return [event.request?.url, event.transaction].some((value) => value?.includes("/api/ask"))
    ? null
    : event;
}

Sentry.init({
  beforeSend: excludeChat,
  beforeSendTransaction: excludeChat,
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  tracesSampleRate: 1.0,
});
