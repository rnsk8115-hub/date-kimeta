import type { Metadata } from "next";
import { M_PLUS_Rounded_1c, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const mplus = M_PLUS_Rounded_1c({
  weight: ["400", "700", "800"],
  variable: "--font-mplus",
  display: "swap",
  preload: false,
});

const noto = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "デートきめた ✨",
  description: "デート前のコーデを AI が診断！自信を持ってデートに行こう",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${mplus.variable} ${noto.variable}`}>
      <body className="min-h-screen pb-20" style={{ fontFamily: "var(--font-noto), sans-serif" }}>
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
