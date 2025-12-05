"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Filter, Download, MapPin, Calendar, Users, ChevronRight, AlertCircle, Trash2 } from "lucide-react"

interface Booking {
  id: string
  pnr: string
  flightNumber: string
  airline: string
  from: string
  to: string
  departDate: string
  departTime: string
  returnDate?: string
  passengers: string[]
  totalPrice: number
  status: "confirmed" | "cancelled" | "completed"
  bookingDate: string
  selectedSeats: string[]
}

const SAMPLE_BOOKINGS: Booking[] = [
  {
    id: "1",
    pnr: "ABC123XYZ",
    flightNumber: "SA-2024",
    airline: "SkyAir",
    from: "New York (JFK)",
    to: "Los Angeles (LAX)",
    departDate: "2025-12-20",
    departTime: "08:00 AM",
    returnDate: "2025-12-27",
    passengers: ["John Doe", "Jane Doe"],
    totalPrice: 490,
    status: "confirmed",
    bookingDate: "2025-12-05",
    selectedSeats: ["12A", "12B"],
  },
  {
    id: "2",
    pnr: "DEF456UVW",
    flightNumber: "CJ-5678",
    airline: "CloudJet",
    from: "London (LHR)",
    to: "Paris (CDG)",
    departDate: "2025-11-15",
    departTime: "14:30",
    passengers: ["John Doe"],
    totalPrice: 150,
    status: "completed",
    bookingDate: "2025-11-10",
    selectedSeats: ["5C"],
  },
  {
    id: "3",
    pnr: "GHI789RST",
    flightNumber: "AF-9012",
    airline: "AeroFly",
    from: "Tokyo (NRT)",
    to: "Singapore (SIN)",
    departDate: "2025-10-05",
    departTime: "22:00",
    passengers: ["John Doe"],
    totalPrice: 320,
    status: "cancelled",
    bookingDate: "2025-10-01",
    selectedSeats: ["7F"],
  },
]

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [bookings, setBookings] = useState<Booking[]>(SAMPLE_BOOKINGS)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [showDetails, setShowDetails] = useState(false)

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.pnr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.flightNumber.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "all") return matchesSearch
    return matchesSearch && booking.status === activeTab
  })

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

  const handleCancelBooking = (id: string) => {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)))
    setShowDetails(false)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Manage Bookings</h1>
          <p className="text-muted-foreground">View, modify, and cancel your flight bookings</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by PNR or flight number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border"
            />
          </div>
          <Button variant="outline" className="border-border flex items-center gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="border-b border-border bg-transparent p-0">
            <TabsTrigger value="all" className="border-b-2 border-b-transparent data-[state=active]:border-b-primary">
              All Bookings
            </TabsTrigger>
            <TabsTrigger
              value="confirmed"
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
            <TabsTrigger
              value="cancelled"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              Cancelled
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4 mt-6">
            {filteredBookings.length === 0 ? (
              <Card className="bg-card border border-border p-12 text-center">
                <p className="text-muted-foreground mb-4">No bookings found</p>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Book a Flight</Button>
              </Card>
            ) : (
              filteredBookings.map((booking) => (
                <Card
                  key={booking.id}
                  className="bg-card border border-border p-6 hover:border-primary transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedBooking(booking)
                    setShowDetails(true)
                  }}
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                    {/* Flight Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div>
                          <p className="font-semibold text-lg mb-1">
                            {booking.from} → {booking.to}
                          </p>
                          <p className="text-sm text-muted-foreground mb-2">
                            {booking.airline} • {booking.flightNumber}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            PNR: <span className="font-mono font-semibold text-foreground">{booking.pnr}</span>
                          </p>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Departure</p>
                            <p className="font-semibold">
                              {new Date(booking.departDate).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Passengers</p>
                            <p className="font-semibold">{booking.passengers.length}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Seats</p>
                            <p className="font-semibold">{booking.selectedSeats.join(", ")}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Status</p>
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(booking.status)}`}
                          >
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price and Actions */}
                    <div className="w-full lg:w-auto flex items-center justify-between lg:flex-col gap-4">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="text-2xl font-bold text-accent">${booking.totalPrice}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground lg:hidden" />
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Details Modal */}
      {showDetails && selectedBooking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="bg-card border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Booking Details</h2>
                  <p className="text-muted-foreground">PNR: {selectedBooking.pnr}</p>
                </div>
                <button onClick={() => setShowDetails(false)} className="text-muted-foreground hover:text-foreground">
                  ✕
                </button>
              </div>

              {/* Flight Info */}
              <div className="space-y-4 pb-4 border-b border-border">
                <h3 className="font-semibold">Flight Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Airline</p>
                    <p className="font-semibold">
                      {selectedBooking.airline} {selectedBooking.flightNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Route</p>
                    <p className="font-semibold">
                      {selectedBooking.from} → {selectedBooking.to}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Departure</p>
                    <p className="font-semibold">
                      {new Date(selectedBooking.departDate).toLocaleDateString()} {selectedBooking.departTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Booked On</p>
                    <p className="font-semibold">{new Date(selectedBooking.bookingDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              {/* Passengers */}
              <div className="space-y-4 pb-4 border-b border-border">
                <h3 className="font-semibold">Passengers</h3>
                <ul className="space-y-2">
                  {selectedBooking.passengers.map((passenger, idx) => (
                    <li key={idx} className="text-sm p-2 bg-muted rounded">
                      {idx + 1}. {passenger}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Seats */}
              <div className="space-y-4 pb-4 border-b border-border">
                <h3 className="font-semibold">Selected Seats</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedBooking.selectedSeats.map((seat) => (
                    <span
                      key={seat}
                      className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded"
                    >
                      {seat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price Summary */}
              <div className="space-y-4 pb-4 border-b border-border">
                <h3 className="font-semibold">Price Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base Fare</span>
                    <span>${selectedBooking.totalPrice * 0.6}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes & Fees</span>
                    <span>${selectedBooking.totalPrice * 0.25}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Seat Selection</span>
                    <span>${selectedBooking.totalPrice * 0.15}</span>
                  </div>
                  <div className="flex justify-between font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-accent">${selectedBooking.totalPrice}</span>
                  </div>
                </div>
              </div>

              {/* Status Alert */}
              {selectedBooking.status === "cancelled" && (
                <div className="bg-red-100 border border-red-300 rounded p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <div className="text-sm text-red-800">
                    <p className="font-semibold mb-1">Booking Cancelled</p>
                    <p>Your booking has been cancelled. Please contact support for refund details.</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download E-Ticket
                </Button>
                {selectedBooking.status === "confirmed" && (
                  <Button
                    variant="destructive"
                    className="flex-1 flex items-center justify-center gap-2"
                    onClick={() => handleCancelBooking(selectedBooking.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                    Cancel Booking
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="border-border flex-1 bg-transparent"
                  onClick={() => setShowDetails(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      <Footer />
    </main>
  )
}
