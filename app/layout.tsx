import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { geistMono, geistSans } from "@/font";
import { ReactQueryProvider } from "@/components/providers/react-query-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import SWRegister from "./sw-register";

export const metadata: Metadata = {
  title: "Adhwan Network",
  description: "Live music production network — Butwal, Nepal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark h-full antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
      )}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[var(--canvas)] text-[var(--ink)]">
        <ReactQueryProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
          <SWRegister />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
