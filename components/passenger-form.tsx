"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft } from "lucide-react"

interface PassengerFormProps {
  passengerCount: number
  passengers: Array<{ name: string; type: string }>
  onSetPassengers: (passengers: Array<{ name: string; type: string }>) => void
  onNext: () => void
  onBack: () => void
}

export default function PassengerForm({
  passengerCount,
  passengers,
  onSetPassengers,
  onNext,
  onBack,
}: PassengerFormProps) {
  const [formData, setFormData] = useState(
    passengers.length > 0 ? passengers : Array.from({ length: passengerCount }, () => ({ name: "", type: "adult" })),
  )

  const handleInputChange = (idx: number, field: string, value: string) => {
    const newData = [...formData]
    newData[idx] = { ...newData[idx], [field]: value }
    setFormData(newData)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.every((p) => p.name.trim())) {
      onSetPassengers(formData)
      onNext()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="flex items-center gap-2 text-primary hover:text-primary/80 transition">
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>
        <div>
          <h2 className="text-2xl font-bold">Passenger Details</h2>
          <p className="text-muted-foreground">
            Enter information for {passengerCount} passenger{passengerCount !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {formData.map((passenger, idx) => (
          <Card key={idx} className="bg-card border border-border p-6">
            <h3 className="font-semibold mb-4">Passenger {idx + 1}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-medium mb-2 block">Full Name</label>
                <Input
                  type="text"
                  value={passenger.name}
                  onChange={(e) => handleInputChange(idx, "name", e.target.value)}
                  placeholder="Enter full name"
                  className="bg-input border-border"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Passenger Type</label>
                <select
                  value={passenger.type}
                  onChange={(e) => handleInputChange(idx, "type", e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground"
                >
                  <option value="adult">Adult</option>
                  <option value="child">Child (2-11 years)</option>
                  <option value="infant">Infant (0-2 years)</option>
                </select>
              </div>
            </div>
          </Card>
        ))}

        <div className="flex gap-4 pt-4">
          <Button type="button" variant="outline" onClick={onBack} className="flex-1 border-border bg-transparent">
            Back
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 py-6 font-semibold"
          >
            Review Booking
          </Button>
        </div>
      </form>
    </div>
  )
}
