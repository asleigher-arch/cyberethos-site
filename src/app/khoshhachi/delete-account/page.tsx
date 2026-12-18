import type { Metadata } from "next";
import { DeleteAccountBody } from "@/components/khoshhachi/delete-copy";

export const metadata: Metadata = {
  title: "خوش حچي | Delete account",
  description:
    "Request deletion of a Khoshhachi (خوش حچي) account and the learning, voice, and profile data tied to it.",
  alternates: { canonical: "/khoshhachi/delete-account" },
};

export default function KhoshhachiDeleteAccountPage() {
  return <DeleteAccountBody />;
}
