/**
 * Empty string keeps that store's download button in "coming soon" mode.
 * Google Play v1.0 is live. Keep App Store empty until Apple clears review.
 */
export const APP_STORE_URL = "";
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=org.cyberethos.khoshhachi";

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
