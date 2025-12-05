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
      <section className="bg-gradient-to-b from-primary to-primary/90 text-primary-foreground py-12">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-balance">Find Your Perfect Flight</h1>
            <p className="text-lg text-primary-foreground/90">Compare prices and book the best deals</p>
          </div>
          <Link href="/setup">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
              Setup Database
            </Button>
          </Link>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <SearchForm />
        <FlightResults />
      </div>
      <Footer />
    </main>
  )
}
