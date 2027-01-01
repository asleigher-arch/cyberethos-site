import type { Metadata } from "next";
import { SupportAr, SupportEn } from "@/components/khoshhachi/support-copy";

export const metadata: Metadata = {
  title: "خوش حچي | Support",
  description:
    "Support for the Khoshhachi (خوش حچي) anonymous identifier, free trial, subscription, and lessons.",
  alternates: { canonical: "/khoshhachi/support" },
};

export default function KhoshhachiSupportPage() {
  return (
    <>
      <SupportAr />
      <SupportEn />
    </>
  );
}
