"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plane } from "lucide-react"
import { useEffect, useState } from "react"

export default function Header() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userName, setUserName] = useState("")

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
    <header className="border-b border-border bg-card">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-primary">
          <Plane className="w-8 h-8" />
          Skyline
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link href="/" className="text-foreground hover:text-primary transition">
                Book Flight
              </Link>
              <Link href="/bookings" className="text-foreground hover:text-primary transition">
                My Bookings
              </Link>
              <span className="text-sm text-muted-foreground">{userName}</span>
            </>
          ) : (
            <>
              <Link href="/bookings" className="text-foreground hover:text-primary transition">
                My Bookings
              </Link>
            </>
          )}
          {isAuthenticated ? (
            <Button onClick={handleLogout} className="bg-accent text-accent-foreground hover:bg-accent/90">
              Sign Out
            </Button>
          ) : (
            <>
              <Link href="/auth/sign-in">
                <Button variant="outline" className="border-border bg-transparent text-foreground hover:bg-muted">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Sign Up</Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
