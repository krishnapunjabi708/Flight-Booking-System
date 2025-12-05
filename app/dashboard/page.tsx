"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plane, Bookmark, Settings, LogOut } from "lucide-react"

interface Booking {
  id: string
  flightNumber: string
  from: string
  to: string
  date: string
  status: "confirmed" | "cancelled" | "completed"
  price: number
  pnr: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [userName, setUserName] = useState("")
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    const authToken = localStorage.getItem("authToken")
    if (!authToken) {
      router.push("/auth/sign-in")
      return
    }

    const name = localStorage.getItem("userName") || "User"
    setUserName(name)

    // Simulated bookings
    setBookings([
      {
        id: "1",
        flightNumber: "SA-2024",
        from: "New York (JFK)",
        to: "Los Angeles (LAX)",
        date: "2025-12-20",
        status: "confirmed",
        price: 245,
        pnr: "ABC123XYZ",
      },
      {
        id: "2",
        flightNumber: "CJ-5678",
        from: "London (LHR)",
        to: "Paris (CDG)",
        date: "2025-11-15",
        status: "completed",
        price: 150,
        pnr: "DEF456UVW",
      },
    ])
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    router.push("/")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome, {userName}!</h1>
            <p className="text-muted-foreground">Manage your flights and bookings</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex items-center gap-2 border-border bg-transparent"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border border-border p-6 cursor-pointer hover:border-primary transition">
            <Plane className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-semibold mb-1">Book a Flight</h3>
            <p className="text-sm text-muted-foreground">Find and book your next flight</p>
          </Card>
          <Card className="bg-card border border-border p-6 cursor-pointer hover:border-primary transition">
            <Bookmark className="w-8 h-8 text-accent mb-2" />
            <h3 className="font-semibold mb-1">Manage Bookings</h3>
            <p className="text-sm text-muted-foreground">View and modify your reservations</p>
          </Card>
          <Card className="bg-card border border-border p-6 cursor-pointer hover:border-primary transition">
            <Settings className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-semibold mb-1">Account Settings</h3>
            <p className="text-sm text-muted-foreground">Manage your profile and preferences</p>
          </Card>
        </div>

        {/* Bookings Section */}
        <Tabs defaultValue="upcoming" className="space-y-4">
          <TabsList className="border-b border-border bg-transparent p-0">
            <TabsTrigger
              value="upcoming"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              Upcoming
            </TabsTrigger>
            <TabsTrigger
              value="completed"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              Completed
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {bookings
              .filter((b) => b.status === "confirmed")
              .map((booking) => (
                <Card key={booking.id} className="bg-card border border-border p-6">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {new Date(booking.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <h3 className="font-bold text-lg mb-1">
                        {booking.from} → {booking.to}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Flight {booking.flightNumber} • PNR: {booking.pnr}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(booking.status)}`}
                        >
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                        <p className="text-lg font-bold text-accent mt-2">${booking.price}</p>
                      </div>
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Manage</Button>
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {bookings
              .filter((b) => b.status === "completed")
              .map((booking) => (
                <Card key={booking.id} className="bg-card border border-border p-6">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {new Date(booking.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <h3 className="font-bold text-lg mb-1">
                        {booking.from} → {booking.to}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Flight {booking.flightNumber} • PNR: {booking.pnr}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(booking.status)}`}
                        >
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                        <p className="text-lg font-bold text-accent mt-2">${booking.price}</p>
                      </div>
                      <Button variant="outline" className="border-border bg-transparent">
                        Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </main>
  )
}
