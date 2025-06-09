"use client"

import type React from "react"

import Link from "next/link"
import { LayoutGrid, Briefcase, Users, BarChart3, Calendar, Settings } from "lucide-react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

function NavLink({ href, icon: Icon, children }: { href: string; icon: React.ElementType; children: React.ReactNode }) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
        isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="h-5 w-5" />
      {children}
    </Link>
  )
}

export default function Sidebar() {
  return (
    <aside className="hidden w-64 flex-col border-r bg-background p-4 sm:flex">
      <div className="flex items-center gap-3 p-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Settings className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold">Pro Plan</h1>
      </div>
      <nav className="mt-6 flex-grow">
        <ul className="space-y-2">
          <li>
            <NavLink href="/" icon={LayoutGrid}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink href="/jobs" icon={Briefcase}>
              Jobs
            </NavLink>
          </li>
          <li>
            <NavLink href="/candidates" icon={Users}>
              Candidates
            </NavLink>
          </li>
          <li>
            <NavLink href="/reports" icon={BarChart3}>
              Reports
            </NavLink>
          </li>
          <li>
            <NavLink href="/calendar" icon={Calendar}>
              Calendar
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="mt-auto">
        <Card>
          <CardHeader className="p-4">
            <CardTitle className="text-sm">Need help?</CardTitle>
            <CardDescription className="text-xs">Check our documentation or contact support.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <Button size="sm" className="w-full" variant="outline">
              Documentation
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="mt-4 border-t pt-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Ana Volkov" />
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">Ana Volkov</p>
            <Link href="#" className="text-xs text-muted-foreground hover:text-primary">
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </aside>
  )
}
