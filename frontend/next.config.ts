import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const config: NextConfig = {};
const { SENTRY_AUTH_TOKEN, SENTRY_ORG, SENTRY_PROJECT, SENTRY_URL } = process.env;
const uploadSourcemaps = Boolean(SENTRY_AUTH_TOKEN && SENTRY_ORG && SENTRY_PROJECT && SENTRY_URL);

export default withSentryConfig(config, {
  authToken: SENTRY_AUTH_TOKEN,
  org: SENTRY_ORG,
  project: SENTRY_PROJECT,
  sentryUrl: SENTRY_URL,
  telemetry: false,
  release: { create: uploadSourcemaps, finalize: uploadSourcemaps },
  sourcemaps: { disable: !uploadSourcemaps, deleteSourcemapsAfterUpload: true },
});
