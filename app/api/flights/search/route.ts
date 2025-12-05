import { connectToDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get("from")
    const to = searchParams.get("to")
    const date = searchParams.get("date")

    console.log("[v0] Search API called - from:", from, "to:", to, "date:", date)

    const { db } = await connectToDatabase()
    const flightsCollection = db.collection("flights")

    const query: any = {}
    if (from) query.from = from
    if (to) query.to = to
    if (date) query.date = new Date(date)

    console.log("[v0] Query object:", query)

    const flights = await flightsCollection.find(query).sort({ price: 1 }).toArray()

    console.log("[v0] Found flights:", flights.length)

    return NextResponse.json({
      success: true,
      data: flights,
      count: flights.length,
    })
  } catch (error) {
    console.error("[v0] Search error:", error)
    return NextResponse.json({ success: false, error: "Search failed", details: String(error) }, { status: 500 })
  }
}
