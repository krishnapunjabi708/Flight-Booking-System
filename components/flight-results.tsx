"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Plane, MapPin } from "lucide-react"

interface Flight {
  _id?: string
  id: string
  airline: string
  airlineCode: string
  departure: string
  arrival: string
  departTime: string
  arrivalTime: string
  duration: string
  price: number
  seats: number
  stops: number
  from: string
  to: string
  date: string
}

const FLIGHT_DATABASE: Flight[] = [
  // Delhi to Mumbai
  {
    id: "AI101",
    airline: "Air India",
    airlineCode: "AI",
    departure: "Delhi",
    arrival: "Mumbai",
    departTime: "08:00 AM",
    arrivalTime: "10:15 AM",
    duration: "2h 15m",
    price: 4500,
    seats: 12,
    stops: 0,
    from: "DEL",
    to: "BOM",
    date: "2025-12-15",
  },
  {
    id: "SG102",
    airline: "SpiceJet",
    airlineCode: "SG",
    departure: "Delhi",
    arrival: "Mumbai",
    departTime: "02:30 PM",
    arrivalTime: "04:45 PM",
    duration: "2h 15m",
    price: 3200,
    seats: 8,
    stops: 0,
    from: "DEL",
    to: "BOM",
    date: "2025-12-15",
  },
  {
    id: "I5103",
    airline: "IndiGo",
    airlineCode: "I5",
    departure: "Delhi",
    arrival: "Mumbai",
    departTime: "06:00 PM",
    arrivalTime: "08:15 PM",
    duration: "2h 15m",
    price: 3800,
    seats: 15,
    stops: 0,
    from: "DEL",
    to: "BOM",
    date: "2025-12-15",
  },
  // Delhi to Bangalore
  {
    id: "AI201",
    airline: "Air India",
    airlineCode: "AI",
    departure: "Delhi",
    arrival: "Bangalore",
    departTime: "07:30 AM",
    arrivalTime: "10:00 AM",
    duration: "2h 30m",
    price: 5200,
    seats: 10,
    stops: 0,
    from: "DEL",
    to: "BLR",
    date: "2025-12-15",
  },
  {
    id: "SG202",
    airline: "SpiceJet",
    airlineCode: "SG",
    departure: "Delhi",
    arrival: "Bangalore",
    departTime: "11:00 AM",
    arrivalTime: "01:30 PM",
    duration: "2h 30m",
    price: 3500,
    seats: 20,
    stops: 0,
    from: "DEL",
    to: "BLR",
    date: "2025-12-15",
  },
  // Mumbai to Bangalore
  {
    id: "I5301",
    airline: "IndiGo",
    airlineCode: "I5",
    departure: "Mumbai",
    arrival: "Bangalore",
    departTime: "09:00 AM",
    arrivalTime: "11:00 AM",
    duration: "2h 00m",
    price: 4200,
    seats: 18,
    stops: 0,
    from: "BOM",
    to: "BLR",
    date: "2025-12-15",
  },
  {
    id: "AI302",
    airline: "Air India",
    airlineCode: "AI",
    departure: "Mumbai",
    arrival: "Bangalore",
    departTime: "01:00 PM",
    arrivalTime: "03:00 PM",
    duration: "2h 00m",
    price: 5500,
    seats: 5,
    stops: 0,
    from: "BOM",
    to: "BLR",
    date: "2025-12-15",
  },
  // Delhi to Hyderabad
  {
    id: "AI401",
    airline: "Air India",
    airlineCode: "AI",
    departure: "Delhi",
    arrival: "Hyderabad",
    departTime: "09:00 AM",
    arrivalTime: "12:30 PM",
    duration: "3h 30m",
    price: 6500,
    seats: 14,
    stops: 0,
    from: "DEL",
    to: "HYD",
    date: "2025-12-15",
  },
]

export default function FlightResults() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [flights, setFlights] = useState<Flight[]>([])
  const [selectedFlight, setSelectedFlight] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState<{ from: string; to: string }>({ from: "", to: "" })

  useEffect(() => {
    const from = searchParams.get("from") || ""
    const to = searchParams.get("to") || ""
    const date = searchParams.get("departDate") || ""

    console.log("[v0] Search params - from:", from, "to:", to, "date:", date)

    if (from && to) {
      setSearchQuery({ from, to })
      fetchFlights(from, to, date)
    } else {
      setFlights([])
      setLoading(false)
    }
  }, [searchParams])

  const fetchFlights = async (from: string, to: string, date: string) => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        from,
        to,
      })
      if (date) {
        params.append("date", date)
      }

      const response = await fetch(`/api/flights/search?${params.toString()}`)
      const result = await response.json()

      console.log("[v0] API Response:", result)

      if (result.success && result.data) {
        setFlights(result.data)
      } else {
        setFlights([])
      }
    } catch (error) {
      console.error("[v0] Error fetching flights:", error)
      setFlights([])
    } finally {
      setLoading(false)
    }
  }

  const handleSelect = (flightId: string) => {
    console.log("[v0] Selected flight:", flightId)
    setSelectedFlight(flightId)
    router.push(`/booking/${flightId}`)
  }

  if (loading) {
    return <div className="text-center py-8 text-foreground">Loading flights...</div>
  }

  const hasSearched = searchQuery.from && searchQuery.to

  return (
    <div className="mt-12 space-y-4">
      {hasSearched ? (
        <>
          <h2 className="text-2xl font-bold mb-6 text-foreground">
            {flights.length} Flight{flights.length !== 1 ? "s" : ""} Available
          </h2>
          {flights.length === 0 ? (
            <Card className="p-8 text-center bg-muted/30">
              <p className="text-muted-foreground">No flights found for this route. Try different cities.</p>
            </Card>
          ) : (
            flights.map((flight) => (
              <Card
                key={flight._id || flight.id}
                className={`p-6 border cursor-pointer transition-all ${
                  selectedFlight === flight.id ? "border-accent bg-accent/5" : "border-border hover:border-primary"
                }`}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  {/* Airline Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Plane className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{flight.airline}</p>
                      <p className="text-xs text-muted-foreground">{flight.airlineCode}</p>
                    </div>
                  </div>

                  {/* Flight Timeline */}
                  <div className="flex-1 flex items-center gap-4 px-4">
                    <div className="text-center min-w-[80px]">
                      <p className="text-2xl font-bold text-foreground">{flight.departTime}</p>
                      <p className="text-sm text-muted-foreground">{flight.departure}</p>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full h-px bg-border" />
                      <p className="text-xs text-muted-foreground flex items-center gap-1 whitespace-nowrap">
                        <Clock className="w-3 h-3" />
                        {flight.duration}
                        {flight.stops > 0 && ` • ${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
                      </p>
                    </div>
                    <div className="text-center min-w-[80px]">
                      <p className="text-2xl font-bold text-foreground">{flight.arrivalTime}</p>
                      <p className="text-sm text-muted-foreground">{flight.arrival}</p>
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-end gap-4 md:flex-col md:items-end w-full md:w-auto">
                    <div className="flex-1 md:flex-none text-right">
                      <p className="text-xs text-muted-foreground">from</p>
                      <p className="text-3xl font-bold text-accent">₹{flight.price.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-muted-foreground mt-1">{flight.seats} seats left</p>
                    </div>
                    <Button
                      onClick={() => handleSelect(flight.id)}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap px-6 py-2"
                    >
                      Select
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </>
      ) : (
        <Card className="p-12 text-center bg-muted/30">
          <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Search for Flights</h3>
          <p className="text-muted-foreground">
            Enter your departure and arrival cities above to search for available flights
          </p>
        </Card>
      )}
    </div>
  )
}
