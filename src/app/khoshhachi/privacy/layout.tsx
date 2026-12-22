import type { ReactNode } from "react";
import LegalShell from "@/components/khoshhachi/LegalShell";

export default function KhoshhachiPrivacyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <LegalShell>{children}</LegalShell>;
}
