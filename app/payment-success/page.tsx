"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, Mail, Download } from "lucide-react"

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const bookingRef = searchParams.get("booking") || "N/A"

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md bg-card border border-border p-8 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-muted-foreground mb-6">
            Your flight has been successfully booked and payment has been processed.
          </p>

          {/* Booking Reference */}
          <div className="bg-primary/5 border border-primary/20 rounded p-4 mb-6">
            <p className="text-xs text-muted-foreground mb-1">Booking Reference</p>
            <p className="text-xl font-bold text-primary font-mono">{bookingRef}</p>
          </div>

          {/* Confirmation Details */}
          <div className="space-y-4 mb-8 text-left">
            <div className="pb-3 border-b border-border">
              <p className="text-xs text-muted-foreground mb-1">Flight Details</p>
              <p className="font-semibold">AI-101 Air India Express</p>
              <p className="text-sm text-muted-foreground">Delhi (DEL) → Mumbai (BOM)</p>
              <p className="text-sm text-muted-foreground">December 15, 2025</p>
            </div>
            <div className="pb-3 border-b border-border">
              <p className="text-xs text-muted-foreground mb-1">Passengers</p>
              <p className="font-semibold">1 Adult</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Amount Paid</p>
              <p className="text-2xl font-bold text-accent">₹4,500</p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3 mb-6">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              Confirmation Sent to Email
            </Button>
            <Button
              variant="outline"
              className="w-full border-border flex items-center justify-center gap-2 bg-transparent"
            >
              <Download className="w-4 h-4" />
              Download E-Ticket
            </Button>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <Link href="/dashboard">
              <Button variant="outline" className="w-full border-border bg-transparent">
                Go to Dashboard
              </Button>
            </Link>
            <Link href="/">
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Book Another Flight
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      <Footer />
    </main>
  )
}
