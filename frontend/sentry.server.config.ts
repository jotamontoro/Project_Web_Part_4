import * as Sentry from "@sentry/nextjs";
Sentry.init({
  dsn: process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  sendDefaultPii: false,
  tracesSampleRate: 0,
  initialScope: { tags: { projeto: "CredFacil", runtime: "server" } },
  beforeSend(event) {
    delete event.user;
    delete event.request;
    delete event.breadcrumbs;
    return event;
  },
});
