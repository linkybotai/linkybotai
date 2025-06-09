import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Sidebar from "@/components/sidebar" // We will create this next
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pro Plan - AI Recruiting Dashboard",
  description: "AI-powered recruiting dashboard",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen w-full bg-muted/40">
            <Sidebar />
            <div className="flex-grow">
              {" "}
              {/* This div will ensure main content takes remaining space */}
              {children}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
