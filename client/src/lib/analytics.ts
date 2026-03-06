import posthog from "posthog-js";

type AnalyticsProperties = Record<string, string | number | boolean | null | undefined>;

const posthogKey = import.meta.env.VITE_POSTHOG_KEY;
const posthogHost = import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com";

let initialized = false;
let hasWarnedMissingConfig = false;

function ensureInitialized(): boolean {
  if (initialized) {
    return true;
  }

  if (!posthogKey) {
    if (!hasWarnedMissingConfig) {
      console.info("PostHog is disabled because VITE_POSTHOG_KEY is not set.");
      hasWarnedMissingConfig = true;
    }
    return false;
  }

  posthog.init(posthogKey, {
    api_host: posthogHost,
    autocapture: true,
    capture_pageview: false,
    capture_pageleave: "if_capture_pageview",
    person_profiles: "identified_only",
  });

  initialized = true;
  return true;
}

export function initAnalytics(): void {
  ensureInitialized();
}

export function captureEvent(eventName: string, properties: AnalyticsProperties = {}): void {
  if (!ensureInitialized()) {
    return;
  }

  posthog.capture(eventName, properties);
}

export function identifyUser(distinctId: string, properties: AnalyticsProperties = {}): void {
  if (!ensureInitialized()) {
    return;
  }

  posthog.identify(distinctId, properties);
}

export function registerSuperProperties(properties: AnalyticsProperties): void {
  if (!ensureInitialized()) {
    return;
  }

  posthog.register(properties);
}
