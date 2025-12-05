"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PaymentForm from "@/components/payment-form"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Lock, AlertCircle } from "lucide-react"

export default function PaymentPage() {
  const router = useRouter()
  const [bookingDetails, setBookingDetails] = useState({
    amount: 0,
    currency: "INR",
    bookingRef: "BK" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    flightId: "",
    selectedSeats: [] as string[],
    passengers: [] as Array<{ name: string; type: string }>,
  })
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "processing" | "success" | "failed" | null>(null)

  useEffect(() => {
    const bookingData = localStorage.getItem("bookingData")
    if (bookingData) {
      const data = JSON.parse(bookingData)
      setBookingDetails((prev) => ({
        ...prev,
        amount: data.totalPrice || 0,
        flightId: data.flightId,
        selectedSeats: data.selectedSeats,
        passengers: data.passengers,
      }))
    }
  }, [])

  const handlePaymentSuccess = async (razorpayPaymentId: string) => {
    setPaymentStatus("processing")
    try {
      const response = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayPaymentId,
          bookingRef: bookingDetails.bookingRef,
          amount: bookingDetails.amount,
          currency: "INR",
        }),
      })

      if (response.ok) {
        setPaymentStatus("success")
        setTimeout(() => {
          router.push(`/payment-success?booking=${bookingDetails.bookingRef}`)
        }, 2000)
      } else {
        setPaymentStatus("failed")
      }
    } catch (error) {
      console.error("[v0] Payment verification error:", error)
      setPaymentStatus("failed")
    }
  }

  const handlePaymentError = () => {
    setPaymentStatus("failed")
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Secure Payment</h1>
        <p className="text-muted-foreground mb-8">Complete your flight booking securely</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            {paymentStatus === "success" ? (
              <Card className="bg-card border border-border p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
                <p className="text-muted-foreground mb-4">
                  Your flight booking has been confirmed. Redirecting to confirmation page...
                </p>
              </Card>
            ) : paymentStatus === "failed" ? (
              <Card className="bg-card border border-destructive/50 p-8">
                <div className="flex gap-4 mb-4">
                  <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                  <div>
                    <h2 className="font-bold text-lg mb-2">Payment Failed</h2>
                    <p className="text-sm text-muted-foreground mb-4">
                      We couldn't process your payment. Please try again or use a different payment method.
                    </p>
                    <Button
                      onClick={() => setPaymentStatus(null)}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <PaymentForm
                amount={bookingDetails.amount}
                bookingRef={bookingDetails.bookingRef}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
                isProcessing={paymentStatus === "processing"}
              />
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="bg-card border border-border p-6 sticky top-20 space-y-4">
              <h3 className="font-semibold text-lg">Order Summary</h3>
              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Booking Ref</span>
                  <span className="font-medium">{bookingDetails.bookingRef}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Flight ID</span>
                  <span className="font-medium">{bookingDetails.flightId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Passengers</span>
                  <span className="font-medium">{bookingDetails.passengers.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Seats</span>
                  <span className="font-medium">{bookingDetails.selectedSeats.join(", ")}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-between items-center">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-bold text-accent">₹{bookingDetails.amount.toLocaleString("en-IN")}</span>
              </div>

              {/* Security Info */}
              <div className="mt-6 space-y-3 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock className="w-4 h-4" />
                  <span>SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="w-4 h-4" />
                  <span>PCI Compliant</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
