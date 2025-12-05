"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Loader } from "lucide-react"

interface PaymentFormProps {
  amount: number
  bookingRef: string
  onSuccess: (paymentId: string) => void
  onError: () => void
  isProcessing: boolean
}

export default function PaymentForm({ amount, bookingRef, onSuccess, onError, isProcessing }: PaymentFormProps) {
  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
  })
  const [error, setError] = useState("")
  const [useRazorpay, setUseRazorpay] = useState(true)
  const [razorpayReady, setRazorpayReady] = useState(false)

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.onload = () => setRazorpayReady(true)
    script.onerror = () => console.error("[v0] Failed to load Razorpay script")
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  const handleRazorpayPayment = async () => {
    setError("")

    if (!razorpayReady) {
      setError("Payment gateway is loading. Please wait a moment and try again.")
      return
    }

    try {
      const response = await fetch("/api/payments/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(amount),
          currency: "INR",
          bookingId: bookingRef,
        }),
      })

      const data = await response.json()

      if (!data.success) {
        setError("Failed to create payment order. Please try again.")
        return
      }

      const options = {
        key: data.key, // Use Razorpay public key from backend
        order_id: data.orderId,
        amount: Math.round(amount * 100), // Amount in paise
        currency: "INR",
        name: "Skyline Airlines",
        description: `Flight Booking - ${bookingRef}`,
        handler: async (response: any) => {
          try {
            const verifyResponse = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayPaymentId: response.razorpay_payment_id,
                razorpayOrderId: response.razorpay_order_id,
                razorpaySignature: response.razorpay_signature,
                bookingRef,
                amount,
              }),
            })

            const verifyData = await verifyResponse.json()
            if (verifyData.success) {
              onSuccess(response.razorpay_payment_id)
            } else {
              setError("Payment verification failed")
              onError()
            }
          } catch (err) {
            console.error("[v0] Verification error:", err)
            onError()
          }
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#2d6a4f", // Updated to green theme
        },
        modal: {
          ondismiss: () => {
            onError()
          },
        },
      }

      if (typeof window !== "undefined" && (window as any).Razorpay) {
        try {
          const rzp = new (window as any).Razorpay(options)
          rzp.open()
        } catch (err) {
          setError("Unable to load payment gateway. Please try again.")
          onError()
        }
      }
    } catch (err) {
      console.error("[v0] Payment error:", err)
      setError("Payment processing failed. Please try again.")
      onError()
    }
  }

  const handleCardPayment = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validate card details
    if (!formData.cardName || !formData.cardNumber || !formData.expiryMonth || !formData.expiryYear || !formData.cvv) {
      setError("Please fill in all card details")
      return
    }

    if (formData.cardNumber.length !== 16) {
      setError("Card number must be 16 digits")
      return
    }

    if (formData.cvv.length !== 3) {
      setError("CVV must be 3 digits")
      return
    }

    // Simulate payment processing
    const mockPaymentId = "pay_" + Math.random().toString(36).substr(2, 14).toUpperCase()
    onSuccess(mockPaymentId)
  }

  return (
    <Card className="bg-card border border-border p-8 space-y-6">
      {/* Payment Method Selector */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setUseRazorpay(true)}
          className={`flex-1 p-4 border-2 rounded-lg transition-all ${
            useRazorpay ? "border-primary bg-primary/5" : "border-border hover:border-border"
          }`}
        >
          <div className="text-lg font-semibold text-center">Razorpay</div>
          <p className="text-xs text-muted-foreground text-center">Secure Payment Gateway</p>
        </button>
        <button
          onClick={() => setUseRazorpay(false)}
          className={`flex-1 p-4 border-2 rounded-lg transition-all ${
            !useRazorpay ? "border-primary bg-primary/5" : "border-border hover:border-border"
          }`}
        >
          <div className="text-lg font-semibold text-center">Credit Card</div>
          <p className="text-xs text-muted-foreground text-center">Direct Payment</p>
        </button>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive rounded p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {useRazorpay ? (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded p-4 text-sm text-blue-800">
            Click the button below to proceed with Razorpay secure payment
          </div>
          <Button
            onClick={handleRazorpayPayment}
            disabled={isProcessing}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 font-semibold flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Processing Payment...
              </>
            ) : (
              `Pay ₹${amount} with Razorpay`
            )}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleCardPayment} className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2">Cardholder Name</label>
            <Input
              type="text"
              value={formData.cardName}
              onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
              placeholder="John Doe"
              className="bg-input border-border"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Card Number</label>
            <Input
              type="text"
              value={formData.cardNumber}
              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value.replace(/\D/g, "").slice(0, 16) })}
              placeholder="1234 5678 9012 3456"
              className="bg-input border-border font-mono"
              maxLength={16}
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">Month</label>
              <select
                value={formData.expiryMonth}
                onChange={(e) => setFormData({ ...formData, expiryMonth: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground"
                required
              >
                <option value="">MM</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={String(i + 1).padStart(2, "0")}>
                    {String(i + 1).padStart(2, "0")}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Year</label>
              <select
                value={formData.expiryYear}
                onChange={(e) => setFormData({ ...formData, expiryYear: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground"
                required
              >
                <option value="">YY</option>
                {Array.from({ length: 10 }, (_, i) => {
                  const year = new Date().getFullYear() + i
                  return (
                    <option key={year} value={String(year).slice(-2)}>
                      {String(year).slice(-2)}
                    </option>
                  )
                })}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">CVV</label>
              <Input
                type="text"
                value={formData.cvv}
                onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })}
                placeholder="123"
                className="bg-input border-border font-mono"
                maxLength={3}
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 font-semibold flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Processing Payment...
              </>
            ) : (
              `Pay ₹${amount} with Card`
            )}
          </Button>
        </form>
      )}

      <p className="text-xs text-center text-muted-foreground">Your payment information is encrypted and secure.</p>
    </Card>
  )
}
