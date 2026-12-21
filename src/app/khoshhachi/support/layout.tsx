import type { ReactNode } from "react";
import LegalShell from "@/components/khoshhachi/LegalShell";

export default function KhoshhachiSupportLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <LegalShell>{children}</LegalShell>;
}
