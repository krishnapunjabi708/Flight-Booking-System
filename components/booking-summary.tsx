import { Card } from "@/components/ui/card"
import { Clock, DollarSign, Plane } from "lucide-react"

interface BookingSummaryProps {
  selectedSeats: string[]
  passengers: Array<{ name: string; type: string }>
  currentStep: "seats" | "passengers" | "review"
  flight?: { airline: string; departure: string; arrival: string; departTime: string; price: number }
}

export default function BookingSummary({
  selectedSeats,
  passengers,
  currentStep,
  flight = {
    airline: "Air India",
    departure: "Delhi (DEL)",
    arrival: "Mumbai (BOM)",
    departTime: "08:00 AM",
    price: 4500,
  },
}: BookingSummaryProps) {
  const basePrice = flight.price
  const seatPrice = 300
  const totalPrice = basePrice * selectedSeats.length + seatPrice * selectedSeats.length

  return (
    <Card className="bg-card border border-border p-6 sticky top-20 space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">Booking Summary</h3>
      </div>

      {/* Flight Details */}
      <div className="space-y-3 pb-4 border-b border-border">
        <div className="flex items-start gap-3">
          <Plane className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium">{flight.airline}</p>
            <p className="text-xs text-muted-foreground">
              {flight.departure} → {flight.arrival}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 ml-8">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <p className="text-sm">{flight.departTime}</p>
        </div>
      </div>

      {/* Selected Seats */}
      {selectedSeats.length > 0 && (
        <div className="pb-4 border-b border-border">
          <p className="text-sm font-medium mb-2">Seats</p>
          <div className="flex flex-wrap gap-2">
            {selectedSeats.map((seat) => (
              <span key={seat} className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded">
                {seat}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Passengers */}
      {passengers.length > 0 && (
        <div className="pb-4 border-b border-border">
          <p className="text-sm font-medium mb-2">Passengers</p>
          <ul className="space-y-1">
            {passengers.map((p, idx) => (
              <li key={idx} className="text-xs text-muted-foreground">
                {p.name} ({p.type})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Price Breakdown */}
      <div className="space-y-2 pb-4 border-b border-border">
        <div className="flex justify-between text-sm">
          <span>Base Price ({selectedSeats.length}x)</span>
          <span>₹{(basePrice * selectedSeats.length).toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Seat Selection</span>
          <span>₹{(seatPrice * selectedSeats.length).toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Total Price</p>
          <p className="text-2xl font-bold text-accent">₹{totalPrice.toLocaleString("en-IN")}</p>
        </div>
        <DollarSign className="w-8 h-8 text-accent opacity-20" />
      </div>

      {/* Status */}
      <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
        {currentStep === "seats" && "👉 Select your seats"}
        {currentStep === "passengers" && "✏️ Enter passenger details"}
        {currentStep === "review" && "✅ Ready to pay"}
      </div>
    </Card>
  )
}
