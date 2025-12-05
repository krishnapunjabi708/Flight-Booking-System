import Header from "@/components/header"
import SearchForm from "@/components/search-form"
import FlightResults from "@/components/flight-results"
import Footer from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <div className="w-full sm:flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 text-balance">
              Find Your Perfect Flight
            </h1>
            <p className="text-base sm:text-lg text-primary-foreground/90">Compare prices and book the best deals</p>
          </div>
          <Link href="/setup" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
              Setup Database
            </Button>
          </Link>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-8 sm:py-12 lg:py-16">
        <SearchForm />
        <FlightResults />
      </div>
      <Footer />
    </main>
  )
}
