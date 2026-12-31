import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { anton, geistMono, geistSans, workSans } from "@/font";
import { ReactQueryProvider } from "@/components/providers/react-query-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ButtonEffects } from "@/components/ui/ButtonEffects";
import { companyInfo } from "@/utils/company-info";
import SWRegister from "./sw-register";

export const metadata: Metadata = {
  metadataBase: new URL(companyInfo.siteUrl),
  title: { default: companyInfo.name, template: `%s | ${companyInfo.name}` },
  openGraph: {
    siteName: companyInfo.name,
    type: "website",
    images: ["/assets/events/rewind-fest-2025-stage.jpg"],
  },
  twitter: { card: "summary_large_image" },
  description:
    "Festivals, concerts and club nights in Butwal, Nepal. The team behind Rewind Fest and Live for Life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "dark h-full antialiased",
        geistSans.variable,
        geistMono.variable,
        anton.variable,
        workSans.variable,
        "font-sans",
      )}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[var(--canvas)] text-[var(--ink)]">
        <ReactQueryProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
          <ButtonEffects />
          <SWRegister />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
