"use client"

import { Button } from "@/components/ui/button"
import { Store, LogOut } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

interface AppHeaderProps {
  userName?: string
  userRole?: string
  showLogout?: boolean
}

export function AppHeader({ userName, userRole, showLogout = true }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Store className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Feria Artesanal</span>
        </Link>

        <div className="flex items-center gap-2">
          {userName && (
            <div className="hidden sm:flex items-center gap-2 mr-2 px-3 py-1.5 rounded-md bg-muted">
              <div className="text-sm">
                <p className="font-semibold text-foreground">{userName}</p>
                {userRole && <p className="text-xs text-muted-foreground">{userRole}</p>}
              </div>
            </div>
          )}
          <ThemeToggle />
          {showLogout && (
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Cerrar Sesión</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
