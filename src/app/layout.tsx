import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { NavigationFab } from "@/components/navigation-fab"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MirrorMD | Healthcare Memory Layer",
  description: "A contextual memory layer powered by Cognimemo",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background font-sans antialiased text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider>
            {children}
            <NavigationFab />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
