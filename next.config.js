const { withSentryConfig } = require("@sentry/nextjs");

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
};

module.exports = process.env.NEXT_PUBLIC_SENTRY_DSN
  ? withSentryConfig(nextConfig, {
      org: "nixlab-technologies",
      project: "portfolio-nextjs",
      authToken: process.env.SENTRY_AUTH_TOKEN,
      telemetry: false,
    })
  : nextConfig;
