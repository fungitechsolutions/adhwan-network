import type { Metadata } from "next"
import "./globals.css"
import { cn } from "@/lib/utils"
import { bebas, ibmPlexMono, instrumentSerif } from "@/font"

export const metadata: Metadata = {
  title: "Adhwan Network",
  description: "Dark brutalist festival landing page.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased dark",
        bebas.variable,
        instrumentSerif.variable,
        ibmPlexMono.variable,
        "font-mono"
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
