import type { Metadata } from "next";
import { PrivacyAr, PrivacyEn } from "@/components/khoshhachi/privacy-copy";

export const metadata: Metadata = {
  title: "خوش حچي | Privacy",
  description:
    "Privacy policy for Khoshhachi (خوش حچي), an 18+ English speaking tutor from Cyber Ethos LLC.",
  alternates: { canonical: "/khoshhachi/privacy" },
};

export default function KhoshhachiPrivacyPage() {
  return (
    <>
      <PrivacyAr />
      <PrivacyEn />
    </>
  );
}
