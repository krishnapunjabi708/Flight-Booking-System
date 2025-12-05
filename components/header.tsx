"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plane } from "lucide-react"
import { useEffect, useState } from "react"

export default function Header() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userName, setUserName] = useState("")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    const name = localStorage.getItem("userName")
    setIsAuthenticated(!!token)
    setUserName(name || "")
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    setIsAuthenticated(false)
    window.location.href = "/"
  }

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4 flex items-center justify-between flex-wrap gap-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl sm:text-2xl text-primary shrink-0">
          <Plane className="w-6 h-6 sm:w-8 sm:h-8" />
          <span className="hidden sm:inline">Skyline</span>
        </Link>
        <div className="hidden md:flex items-center gap-2 lg:gap-4 flex-1 justify-end">
          {isAuthenticated ? (
            <>
              <Link href="/" className="text-sm lg:text-base text-foreground hover:text-primary transition">
                Book Flight
              </Link>
              <Link href="/bookings" className="text-sm lg:text-base text-foreground hover:text-primary transition">
                My Bookings
              </Link>
              <span className="text-xs lg:text-sm text-muted-foreground">{userName}</span>
            </>
          ) : (
            <>
              <Link href="/bookings" className="text-sm lg:text-base text-foreground hover:text-primary transition">
                My Bookings
              </Link>
            </>
          )}
          {isAuthenticated ? (
            <Button
              onClick={handleLogout}
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-sm py-2 px-4"
            >
              Sign Out
            </Button>
          ) : (
            <div className="flex gap-2">
              <Link href="/auth/sign-in">
                <Button
                  variant="outline"
                  className="border-border bg-transparent text-foreground hover:bg-muted text-sm py-2 px-3"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm py-2 px-3">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
        <div className="md:hidden flex gap-2">
          {isAuthenticated ? (
            <Button
              onClick={handleLogout}
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs py-2 px-3"
            >
              Sign Out
            </Button>
          ) : (
            <div className="flex gap-1">
              <Link href="/auth/sign-in">
                <Button
                  variant="outline"
                  className="border-border bg-transparent text-foreground hover:bg-muted text-xs py-2 px-2"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs py-2 px-2">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
