import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { currentUser } from "@/lib/auth";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "MedStead Group — Medical logistics and freight",
    template: "%s · MedStead Group",
  },
  description:
    "Book medical logistics and freight with MedStead Group: Express Air, Standard Sea, and hard-to-reach medical cargo from Fort Lauderdale. Invoice / pay later. Drone medical delivery is in development.",
  metadataBase: new URL("https://www.medsteadtransport.com"),
  openGraph: {
    title: "MedStead Group — Medical logistics and freight",
    description:
      "Book medical logistics and freight with MedStead Group: Express Air, Standard Sea, and hard-to-reach medical cargo from Fort Lauderdale. Invoice / pay later. Drone medical delivery is in development.",
    url: "https://www.medsteadtransport.com",
    siteName: "MedStead Group",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MedStead Group — Medical logistics and freight",
    description:
      "Book medical logistics and freight with MedStead Group: Express Air, Standard Sea, and hard-to-reach medical cargo from Fort Lauderdale. Invoice / pay later. Drone medical delivery is in development.",
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  applicationName: "MedStead Group",
  themeColor: "#060F22",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MedStead Group",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <SiteChrome signedIn={Boolean(user && user.role === "CUSTOMER")}>{children}</SiteChrome>
      </body>
    </html>
  );
}
