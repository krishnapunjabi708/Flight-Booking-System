"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { AlertCircle, CheckCircle, Loader } from "lucide-react"
import Link from "next/link"

export default function SetupPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSeedData = async () => {
    setLoading(true)
    setMessage("")
    try {
      const response = await fetch("/api/seed", {
        method: "POST",
      })

      const data = await response.json()
      console.log("[v0] Seeding response:", data)

      if (data.success) {
        setIsSuccess(true)
        setMessage(`Success! Added ${data.flights} flights to your database.`)
      } else {
        setIsSuccess(false)
        setMessage(`Error: ${data.error || "Failed to seed data"}`)
      }
    } catch (error) {
      setIsSuccess(false)
      setMessage(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)
      console.error("[v0] Seeding error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <section className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Setup Flight Database</h1>
          <p className="text-primary-foreground/80 mt-2">Populate MongoDB with Indian flight data</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-12 flex-1">
        <Card className="p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Add Flight Data</h2>
            <p className="text-muted-foreground">
              Click the button below to seed your MongoDB database with real flight data from major Indian cities
              including Delhi, Mumbai, Bangalore, Hyderabad, Kolkata, Kochi, and Chennai.
            </p>

            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <p className="text-sm font-semibold text-foreground">This will:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Clear existing flight data from MongoDB</li>
                <li>Add 16+ flights with realistic pricing in INR</li>
                <li>Enable search functionality for all city pairs</li>
                <li>Set up booking and payment flow</li>
              </ul>
            </div>
          </div>

          <Button
            onClick={handleSeedData}
            disabled={loading}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 font-semibold text-lg"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 mr-2 animate-spin" />
                Seeding Database...
              </>
            ) : (
              "Seed Flight Data"
            )}
          </Button>

          {message && (
            <div
              className={`p-4 rounded-lg flex gap-3 ${
                isSuccess ? "bg-green-500/10 border border-green-500/30" : "bg-red-500/10 border border-red-500/30"
              }`}
            >
              {isSuccess ? (
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <p className={isSuccess ? "text-green-600" : "text-red-600"}>{message}</p>
            </div>
          )}

          {isSuccess && (
            <Link href="/" className="block">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Go to Home and Search Flights
              </Button>
            </Link>
          )}
        </Card>

        <Card className="p-6 mt-6 bg-muted/30 space-y-4">
          <h3 className="font-semibold text-foreground">After Seeding:</h3>
          <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
            <li>Go back to the home page</li>
            <li>Select cities (e.g., Delhi to Mumbai)</li>
            <li>Select a date and number of passengers</li>
            <li>Click "Search Flights"</li>
            <li>View available flights and click "Select" to book</li>
          </ol>
        </Card>
      </div>

      <Footer />
    </main>
  )
}
