import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "MathDuo AI - Nền tảng học Toán Tiểu Học tích hợp AI",
  description:
    "Website luyện tập cộng, trừ, nhân, chia và giải toán lời văn tích hợp AI Chatbot gợi mở tư duy và Dashboard quản lý tiến độ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
