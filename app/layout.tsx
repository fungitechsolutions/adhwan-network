import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { bebas, ibmPlexMono, instrumentSerif } from "@/font";
import { ReactQueryProvider } from "@/components/providers/react-query-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import SWRegister from "./sw-register";

export const metadata: Metadata = {
  title: "Adhwan Network",
  description: "Dark brutalist festival landing page.",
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
        "h-full antialiased dark",
        bebas.variable,
        instrumentSerif.variable,
        ibmPlexMono.variable,
        "font-mono",
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ReactQueryProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster />
          <SWRegister />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
