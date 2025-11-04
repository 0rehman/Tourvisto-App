import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figTreeSans = Figtree({
  variable: "--font-figtree-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tourvisto",
  description: "Tourvisto App",
  icons: {
    icon: "/favicon.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${figTreeSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
