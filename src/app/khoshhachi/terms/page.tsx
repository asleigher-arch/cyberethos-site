import type { Metadata } from "next";
import { TermsAr, TermsEn } from "@/components/khoshhachi/terms-copy";

export const metadata: Metadata = {
  title: "خوش حچي | Terms",
  description:
    "Terms of use for Khoshhachi (خوش حچي), including the 7-day free trial, monthly and yearly subscriptions, and the 15-minute daily voice cap.",
  alternates: { canonical: "/khoshhachi/terms" },
};

export default function KhoshhachiTermsPage() {
  return (
    <>
      <TermsAr />
      <TermsEn />
    </>
  );
}
