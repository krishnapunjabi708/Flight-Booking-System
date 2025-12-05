"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

interface SeatSelectorProps {
  selectedSeats: string[]
  onSelectSeats: (seats: string[]) => void
  onNext: () => void
}

export default function SeatSelector({ selectedSeats, onSelectSeats, onNext }: SeatSelectorProps) {
  const rows = ["A", "B", "C", "D", "E", "F"]
  const cols = Array.from({ length: 6 }, (_, i) => i + 1)

  // Simulated occupied seats
  const occupiedSeats = ["A1", "A2", "B3", "C1", "C4", "D2", "E5", "F1", "F3"]
  const emergencySeats = ["A6", "F6"]

  const toggleSeat = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return

    if (selectedSeats.includes(seatId)) {
      onSelectSeats(selectedSeats.filter((s) => s !== seatId))
    } else {
      onSelectSeats([...selectedSeats, seatId])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Select Your Seats</h2>
        <p className="text-muted-foreground">Choose comfortable seats for your journey</p>
      </div>

      <Card className="bg-card border border-border p-8">
        {/* Legend */}
        <div className="mb-8 flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-primary rounded" />
            <span className="text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded" />
            <span className="text-sm">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-muted rounded" />
            <span className="text-sm">Occupied</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-accent rounded" />
            <span className="text-sm">Emergency Exit</span>
          </div>
        </div>

        {/* Seats Grid */}
        <div className="bg-background p-6 rounded-lg border border-border inline-block">
          {/* Cockpit */}
          <div className="text-center mb-8 text-xs font-semibold text-muted-foreground">COCKPIT</div>

          {/* Seats */}
          <div className="space-y-3">
            {rows.map((row) => (
              <div key={row} className="flex items-center gap-2">
                <span className="w-6 font-semibold text-center text-sm">{row}</span>
                <div className="flex gap-2">
                  {cols.map((col) => {
                    const seatId = `${row}${col}`
                    const isOccupied = occupiedSeats.includes(seatId)
                    const isSelected = selectedSeats.includes(seatId)
                    const isEmergency = emergencySeats.includes(seatId)

                    return (
                      <button
                        key={seatId}
                        onClick={() => toggleSeat(seatId)}
                        disabled={isOccupied}
                        className={`w-8 h-8 rounded text-xs font-semibold transition-all ${
                          isOccupied
                            ? "bg-muted cursor-not-allowed"
                            : isSelected
                              ? "bg-primary text-primary-foreground"
                              : isEmergency
                                ? "border-2 border-accent text-foreground hover:bg-accent/10"
                                : "border-2 border-primary text-foreground hover:bg-primary/10"
                        }`}
                      >
                        {col}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Tail */}
          <div className="text-center mt-8 text-xs font-semibold text-muted-foreground">TAIL</div>
        </div>

        {/* Emergency Exit Warning */}
        {selectedSeats.some((s) => emergencySeats.includes(s)) && (
          <div className="mt-6 bg-accent/10 border border-accent rounded p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-accent mb-1">Emergency Exit Row</p>
              <p className="text-accent/80">
                You have selected emergency exit seats. These seats have special restrictions.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          onClick={onNext}
          disabled={selectedSeats.length === 0}
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 py-6 font-semibold"
        >
          Continue with {selectedSeats.length} seat{selectedSeats.length !== 1 ? "s" : ""}
        </Button>
      </div>
    </div>
  )
}
