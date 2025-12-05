"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin, Calendar, Users } from "lucide-react"
import { useRouter } from "next/navigation"

const INDIAN_CITIES = [
  { code: "DEL", name: "Delhi (DEL)" },
  { code: "BOM", name: "Mumbai (BOM)" },
  { code: "BLR", name: "Bangalore (BLR)" },
  { code: "HYD", name: "Hyderabad (HYD)" },
  { code: "CCU", name: "Kolkata (CCU)" },
  { code: "COK", name: "Kochi (COK)" },
  { code: "MAA", name: "Chennai (MAA)" },
  { code: "AMD", name: "Ahmedabad (AMD)" },
  { code: "PNQ", name: "Pune (PNQ)" },
  { code: "JAI", name: "Jaipur (JAI)" },
]

export default function SearchForm() {
  const router = useRouter()
  const [tripType, setTripType] = useState("roundtrip")
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    departDate: "",
    returnDate: "",
    passengers: "1",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.from || !formData.to || !formData.departDate) {
      alert("Please fill all required fields")
      return
    }
    const params = new URLSearchParams({
      from: formData.from,
      to: formData.to,
      departDate: formData.departDate,
      returnDate: formData.returnDate || "",
      passengers: formData.passengers,
      tripType,
    })
    router.push(`/flights?${params.toString()}`)
  }

  return (
    <Card className="bg-card p-4 sm:p-6 md:p-8 border border-border rounded-lg shadow-lg">
      <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
        <label className="flex items-center gap-2 cursor-pointer text-sm sm:text-base">
          <input
            type="radio"
            value="roundtrip"
            checked={tripType === "roundtrip"}
            onChange={(e) => setTripType(e.target.value)}
            className="w-4 h-4"
          />
          <span className="font-medium">Round Trip</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-sm sm:text-base">
          <input
            type="radio"
            value="oneway"
            checked={tripType === "oneway"}
            onChange={(e) => setTripType(e.target.value)}
            className="w-4 h-4"
          />
          <span className="font-medium">One Way</span>
        </label>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {/* From */}
          <div className="space-y-1 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium flex items-center gap-2">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              From
            </label>
            <select
              value={formData.from}
              onChange={(e) => setFormData({ ...formData, from: e.target.value })}
              className="w-full px-2 sm:px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm"
            >
              <option value="">Select city</option>
              {INDIAN_CITIES.map((city) => (
                <option key={city.code} value={city.code}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          {/* To */}
          <div className="space-y-1 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium flex items-center gap-2">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              To
            </label>
            <select
              value={formData.to}
              onChange={(e) => setFormData({ ...formData, to: e.target.value })}
              className="w-full px-2 sm:px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm"
            >
              <option value="">Select city</option>
              {INDIAN_CITIES.map((city) => (
                <option key={city.code} value={city.code}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          {/* Depart Date */}
          <div className="space-y-1 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium flex items-center gap-2">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              Depart
            </label>
            <input
              type="date"
              value={formData.departDate}
              onChange={(e) => setFormData({ ...formData, departDate: e.target.value })}
              className="w-full px-2 sm:px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm"
            />
          </div>

          {/* Return Date */}
          {tripType === "roundtrip" && (
            <div className="space-y-1 sm:space-y-2">
              <label className="text-xs sm:text-sm font-medium flex items-center gap-2">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                Return
              </label>
              <input
                type="date"
                value={formData.returnDate}
                onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                className="w-full px-2 sm:px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm"
              />
            </div>
          )}

          {/* Passengers */}
          <div className="space-y-1 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium flex items-center gap-2">
              <Users className="w-3 h-3 sm:w-4 sm:h-4" />
              Passengers
            </label>
            <select
              value={formData.passengers}
              onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
              className="w-full px-2 sm:px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Pax" : "Pax"}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-4 sm:py-5 lg:py-6 font-semibold text-base sm:text-lg"
          onClick={() => console.log("Search Flights button clicked")}
        >
          Search Flights
        </Button>
      </form>
    </Card>
  )
}
