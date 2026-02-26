import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "トリニティ業務ポータル",
  description: "福祉事業所向け業務管理システム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
