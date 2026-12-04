import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { RealtimeProvider } from "@/components/realtime/RealtimeProvider";

export const metadata: Metadata = {
  title: "MediChannel | Lanka Care Hospital",
  description: "Hospital channelling and appointment system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Member 4 integration: one shared connection provider for all team screens. */}
        <RealtimeProvider>
          <SiteHeader />
          {children}
        </RealtimeProvider>
      </body>
    </html>
  );
}
