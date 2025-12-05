"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SeatSelector from "@/components/seat-selector"
import PassengerForm from "@/components/passenger-form"
import BookingSummary from "@/components/booking-summary"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const FLIGHT_DATABASE: Record<
  string,
  { airline: string; departure: string; arrival: string; departTime: string; price: number }
> = {
  AI101: {
    airline: "Air India",
    departure: "Delhi (DEL)",
    arrival: "Mumbai (BOM)",
    departTime: "08:00 AM",
    price: 4500,
  },
  SG102: {
    airline: "SpiceJet",
    departure: "Delhi (DEL)",
    arrival: "Mumbai (BOM)",
    departTime: "02:30 PM",
    price: 3200,
  },
  I5103: {
    airline: "IndiGo",
    departure: "Delhi (DEL)",
    arrival: "Mumbai (BOM)",
    departTime: "06:00 PM",
    price: 3800,
  },
  AI201: {
    airline: "Air India",
    departure: "Delhi (DEL)",
    arrival: "Bangalore (BLR)",
    departTime: "07:30 AM",
    price: 5200,
  },
  SG202: {
    airline: "SpiceJet",
    departure: "Delhi (DEL)",
    arrival: "Bangalore (BLR)",
    departTime: "11:00 AM",
    price: 3500,
  },
  I5301: {
    airline: "IndiGo",
    departure: "Mumbai (BOM)",
    arrival: "Bangalore (BLR)",
    departTime: "09:00 AM",
    price: 4200,
  },
  AI302: {
    airline: "Air India",
    departure: "Mumbai (BOM)",
    arrival: "Bangalore (BLR)",
    departTime: "01:00 PM",
    price: 5500,
  },
}

export default function BookingPage() {
  const params = useParams()
  const router = useRouter()
  const flightId = params.flightId as string
  const flight = FLIGHT_DATABASE[flightId] || FLIGHT_DATABASE["AI101"]

  const [currentStep, setCurrentStep] = useState<"seats" | "passengers" | "review">("seats")
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])
  const [passengers, setPassengers] = useState<Array<{ name: string; type: string }>>([])

  const handleProceedToPayment = () => {
    const bookingData = {
      flightId,
      selectedSeats,
      passengers,
      totalPrice: flight.price * selectedSeats.length,
    }
    localStorage.setItem("bookingData", JSON.stringify(bookingData))
    router.push("/payment")
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-10">
        {/* Progress Steps */}
        <div className="mb-6 sm:mb-8 flex items-center gap-3 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80 text-sm sm:text-base">
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <div className="flex-1 flex gap-2 sm:gap-4">
            {(["seats", "passengers", "review"] as const).map((step, idx) => (
              <div
                key={step}
                className={`flex-1 h-1 rounded-full transition-colors ${
                  currentStep === step
                    ? "bg-primary"
                    : ["seats", "passengers", "review"].indexOf(currentStep) > idx
                      ? "bg-accent"
                      : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 min-w-0">
            {currentStep === "seats" && (
              <SeatSelector
                selectedSeats={selectedSeats}
                onSelectSeats={setSelectedSeats}
                onNext={() => setCurrentStep("passengers")}
              />
            )}
            {currentStep === "passengers" && (
              <PassengerForm
                passengerCount={selectedSeats.length}
                passengers={passengers}
                onSetPassengers={setPassengers}
                onNext={() => setCurrentStep("review")}
                onBack={() => setCurrentStep("seats")}
              />
            )}
            {currentStep === "review" && (
              <div className="bg-card border border-border rounded-lg p-4 sm:p-6 lg:p-8 space-y-6">
                <div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">Review Your Booking</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Verify all details before proceeding to payment
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="pb-4 border-b border-border">
                    <h3 className="font-semibold mb-3 text-base sm:text-lg">Flight Details</h3>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Airline</p>
                        <p className="font-semibold">{flight.airline}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Departure</p>
                        <p className="font-semibold">{flight.departTime}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">From</p>
                        <p className="font-semibold">{flight.departure}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">To</p>
                        <p className="font-semibold">{flight.arrival}</p>
                      </div>
                    </div>
                  </div>
                  <div className="pb-4 border-b border-border">
                    <h3 className="font-semibold mb-3 text-base sm:text-lg">Selected Seats</h3>
                    <p className="text-accent font-semibold text-base sm:text-lg">{selectedSeats.join(", ")}</p>
                  </div>
                  <div className="pb-4 border-b border-border">
                    <h3 className="font-semibold mb-3 text-base sm:text-lg">Passengers</h3>
                    <ul className="space-y-2 text-xs sm:text-sm">
                      {passengers.map((p, idx) => (
                        <li key={idx} className="flex justify-between">
                          <span>{p.name}</span>
                          <span className="text-muted-foreground">({p.type})</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6">
                      <span className="text-base sm:text-lg font-semibold">Total Price:</span>
                      <span className="text-2xl sm:text-3xl font-bold text-accent">
                        ₹{flight.price * selectedSeats.length}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <Button
                        onClick={() => setCurrentStep("passengers")}
                        variant="outline"
                        className="flex-1 py-5 sm:py-6 text-sm sm:text-base"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={handleProceedToPayment}
                        className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 py-5 sm:py-6 font-semibold text-sm sm:text-base"
                      >
                        Proceed to Payment
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Summary - Sticky on desktop */}
          <div className="lg:sticky lg:top-20 h-fit">
            <BookingSummary
              selectedSeats={selectedSeats}
              passengers={passengers}
              currentStep={currentStep}
              flight={flight}
            />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
