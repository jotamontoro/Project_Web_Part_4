import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";
const config: NextConfig = { productionBrowserSourceMaps: true };
export default withSentryConfig(config, { silent: true, sourcemaps: { disable: true } });
