"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { AlertCircle, CheckCircle, Loader, ExternalLink } from "lucide-react"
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
        const errorMsg = data.error || "Failed to seed data"
        if (errorMsg.includes("auth")) {
          setMessage(
            `MongoDB Authentication Error: ${errorMsg}. Please check your IP whitelist in MongoDB Atlas (see instructions below).`,
          )
        } else {
          setMessage(`Error: ${errorMsg}`)
        }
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
          <p className="text-primary-foreground/80 mt-2">Configure MongoDB and populate with Indian flight data</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-12 flex-1">
        <Card className="p-6 mb-6 border-orange-200 bg-orange-50">
          <div className="flex gap-3 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <h2 className="text-lg font-semibold text-orange-900">Important: MongoDB Setup Required</h2>
          </div>
          <p className="text-orange-800 mb-4">If you get an "authentication failed" error, follow these steps:</p>
          <ol className="space-y-3 text-sm text-orange-800 list-decimal list-inside">
            <li>
              Go to{" "}
              <a
                href="https://cloud.mongodb.com/v2/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:text-orange-900 inline-flex items-center gap-1"
              >
                MongoDB Atlas Dashboard <ExternalLink className="w-4 h-4" />
              </a>
            </li>
            <li>Log in with your account</li>
            <li>Click on your "krishnadatabase" project</li>
            <li>Go to "Network Access" in the left sidebar</li>
            <li>Click "Add IP Address"</li>
            <li>Select "Allow access from anywhere" (0.0.0.0/0) for development</li>
            <li>Click "Confirm" and wait 2-3 minutes for changes to apply</li>
            <li>Come back here and try seeding again</li>
          </ol>
        </Card>

        <Card className="p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Add Flight Data</h2>
            <p className="text-muted-foreground">
              Click the button below to seed your MongoDB database with real flight data from major Indian cities
              including Delhi, Mumbai, Bangalore, Hyderabad, Kolkata, Kochi, and Chennai.
            </p>

            <div className="bg-muted/50 p-4 rounded-lg space-y-2">
              <p className="text-sm font-semibold text-foreground">This will add:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>18 flights with realistic pricing in INR</li>
                <li>Multiple routes between major cities</li>
                <li>Search functionality for all city pairs</li>
                <li>Complete booking and payment flow data</li>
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
              <p className={isSuccess ? "text-green-600 text-sm" : "text-red-600 text-sm"}>{message}</p>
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
          <h3 className="font-semibold text-foreground">After Successful Seeding:</h3>
          <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
            <li>Go back to the home page</li>
            <li>Select "From" city (e.g., Delhi)</li>
            <li>Select "To" city (e.g., Mumbai)</li>
            <li>Select a travel date</li>
            <li>Enter number of passengers</li>
            <li>Click "Search Flights" button</li>
            <li>View available flights and click "Select" to book</li>
            <li>Complete the booking with Razorpay payment</li>
          </ol>
        </Card>
      </div>

      <Footer />
    </main>
  )
}
