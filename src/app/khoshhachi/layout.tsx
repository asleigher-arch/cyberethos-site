import type { Metadata } from "next";
import { Noto_Naskh_Arabic } from "next/font/google";
import type { ReactNode } from "react";
import "./khoshhachi.css";

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-naskh",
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
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <div className={`${naskh.variable} khoshhachi-layout`}>{children}</div>
    </>
  );
}
