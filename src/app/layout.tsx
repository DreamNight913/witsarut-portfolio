import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Anton, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["300", "400", "600", "700"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "วิศรุต ปะวันนา | UX/UI Designer",
    template: "%s | Witsarut Pawanna",
  },
  description:
    "พอร์ต UX/UI ของวิศรุต ปะวันนา เปลี่ยนความต้องการทางธุรกิจและลำดับหน้าจอ ให้เป็นประสบการณ์ดิจิทัลที่ผู้ใช้เข้าใจและทีมพัฒนานำไปสร้างต่อได้",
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
    <html lang="th" data-scroll-behavior="smooth">
      <body className={`${notoSansThai.variable} ${anton.variable} ${jakarta.variable}`}>{children}</body>
    </html>
  );
}
