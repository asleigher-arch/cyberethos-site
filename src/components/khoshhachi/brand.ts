/** Identity and endpoints from the Khoshhachi branding file. */
export const brand = {
  displayNameAr: "خوش حچي",
  displayNameEn: "Khoshhachi",
  companyName: "Cyber Ethos LLC",
  address: "302 Washington St 104, San Diego, CA 92103-2110",
  email: "info@cyberethos.org",
  bundleId: "org.cyberethos.khoshhachi",
  minimumAge: 18,
  trialDays: 7,
  dailyVoiceMinutes: 15,
  origin: "https://cyberethos.org",
  apiDeleteUrl: "https://api.cyberethos.org/v1/account/delete-request",
} as const;

export const policyPages = [
  {
    id: "privacy",
    href: "/khoshhachi/privacy",
    ar: "الخصوصية",
    en: "Privacy",
    title: "خوش حچي | Privacy",
  },
  {
    id: "terms",
    href: "/khoshhachi/terms",
    ar: "الشروط",
    en: "Terms",
    title: "خوش حچي | Terms",
  },
  {
    id: "support",
    href: "/khoshhachi/support",
    ar: "الدعم",
    en: "Support",
    title: "خوش حچي | Support",
  },
  {
    id: "delete-account",
    href: "/khoshhachi/delete-account",
    ar: "حذف الحساب",
    en: "Delete account",
    title: "خوش حچي | Delete account",
  },
] as const;

export type PolicyPageId = (typeof policyPages)[number]["id"];

export function absoluteUrl(path: string) {
  return `${brand.origin}${path}`;
}
