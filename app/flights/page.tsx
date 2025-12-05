import Header from "@/components/header"
import FlightResults from "@/components/flight-results"
import Footer from "@/components/footer"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export const metadata = {
  title: "Flight Search Results - Skyline",
  description: "View available flights and book your journey",
}

export default function FlightsPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-8 w-full">
        <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6">
          <ChevronLeft className="w-5 h-5" />
          Back to Search
        </Link>
      </div>
      <section className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Search Results</h1>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-12 flex-1">
        <FlightResults />
      </div>
      <Footer />
    </main>
  )
}
