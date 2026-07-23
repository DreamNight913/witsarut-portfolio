import type { Metadata, Viewport } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-kanit",
});

export const metadata: Metadata = {
  title: {
    default: "วิศรุต ปะวันนา | UX/UI & Digital Product Designer",
    template: "%s | Witsarut Pawanna",
  },
  description:
    "พอร์ต UX/UI และ Digital Product ของวิศรุต ปะวันนา ครอบคลุม workflow, screen flow, system UI และ developer handoff",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={kanit.variable}>{children}</body>
    </html>
  );
}
