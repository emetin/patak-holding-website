import type { Metadata } from "next";
import "@/css/base/reset.css";
import "@/css/base/variables.css";
import "@/css/base/typography.css";
import "@/css/base/globals.css";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Patak Holding | Real Estate & Investment",
  description:
    "Patak Holding develops and manages real estate projects with a focus on quality, trust, sustainability, and long-term value creation.",
  icons: {
    icon: "/images/logo/favicon.png",
    shortcut: "/images/logo/favicon.png",
    apple: "/images/logo/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}