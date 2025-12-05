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

      <Card className="bg-card border border-border p-4 sm:p-6 lg:p-8">
        {/* Legend */}
        <div className="mb-6 sm:mb-8 flex flex-wrap gap-3 sm:gap-6 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-primary rounded" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-primary rounded" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-muted rounded" />
            <span>Occupied</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-accent rounded" />
            <span>Exit</span>
          </div>
        </div>

        {/* Seats Grid - Scrollable on mobile */}
        <div className="bg-background p-3 sm:p-4 lg:p-6 rounded-lg border border-border inline-block max-w-full overflow-x-auto">
          <div className="text-center mb-4 sm:mb-8 text-xs font-semibold text-muted-foreground">COCKPIT</div>
          <div className="space-y-2 sm:space-y-3 min-w-min">
            {rows.map((row) => (
              <div key={row} className="flex items-center gap-1 sm:gap-2">
                <span className="w-5 font-semibold text-center text-xs sm:text-sm">{row}</span>
                <div className="flex gap-1 sm:gap-2">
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
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded text-xs font-semibold transition-all ${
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
          <div className="text-center mt-4 sm:mt-8 text-xs font-semibold text-muted-foreground">TAIL</div>
        </div>

        {/* Emergency Warning */}
        {selectedSeats.some((s) => emergencySeats.includes(s)) && (
          <div className="mt-4 sm:mt-6 bg-accent/10 border border-accent rounded p-3 sm:p-4 flex gap-3">
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <p className="font-semibold text-accent mb-1">Emergency Exit Row</p>
              <p className="text-accent/80">
                You have selected emergency exit seats. These seats have special restrictions.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Actions */}
      <div className="flex gap-3 sm:gap-4">
        <Button
          onClick={onNext}
          disabled={selectedSeats.length === 0}
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 py-4 sm:py-5 lg:py-6 font-semibold text-sm sm:text-base"
        >
          Continue with {selectedSeats.length} seat{selectedSeats.length !== 1 ? "s" : ""}
        </Button>
      </div>
    </div>
  )
}
