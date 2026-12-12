import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { RealtimeProvider } from "@/components/realtime/RealtimeProvider";
import { NotificationProvider, NotificationDrawer, NotificationToast } from "@/components/realtime";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: "MediChannel | Lanka Care Hospital",
  description: "Hospital channelling and appointment system"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {/* Member 4 integration: one shared connection provider for all team screens. */}
        <RealtimeProvider>
          {/* Member 4 integration: private alert state shares the existing connection. */}
          <NotificationProvider>
            <SiteHeader />
            {children}
            <NotificationDrawer />
            <NotificationToast />
          </NotificationProvider>
        </RealtimeProvider>
      </body>
    </html>
  );
}
