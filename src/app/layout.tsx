import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rizqi Bagas Wicaksono — Full Stack Developer",
    template: "%s — Rizqi Bagas Wicaksono",
  },
  description:
    "Full Stack Developer & Informatics Student portfolio showcasing production web applications, system architecture case studies, and engineering experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#081710] text-[#F4FBF7] font-sans antialiased selection:bg-[#10B981]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
