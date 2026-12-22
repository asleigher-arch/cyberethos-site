/**
 * Swap these two values when v1.0 is approved in the stores.
 * Empty string keeps the download buttons in "coming soon" mode.
 */
export const APP_STORE_URL = "";
export const GOOGLE_PLAY_URL = "";

export const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "ref",
  "creator",
] as const;

export type TrackingKey = (typeof TRACKING_KEYS)[number];

export const SCREENSHOTS = {
  speaking: "/images/khoshhachi/khoshhachi-speaking.png",
  feedback: "/images/khoshhachi/khoshhachi-feedback.png",
  path: "/images/khoshhachi/khoshhachi-path.png",
  home: "/images/khoshhachi/khoshhachi-home.png",
} as const;
