import type { Metadata } from "next";
import { Cairo, Noto_Naskh_Arabic } from "next/font/google";
import type { ReactNode } from "react";
import "./khoshhachi.css";

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-naskh",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cyberethos.org"),
  applicationName: "Khoshhachi",
  robots: { index: true, follow: true },
};

export default function KhoshhachiLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={`${naskh.variable} ${cairo.variable}`}>{children}</div>
  );
}
