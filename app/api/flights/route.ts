import { connectToDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get("from")
    const to = searchParams.get("to")

    const { db } = await connectToDatabase()
    const flightsCollection = db.collection("flights")

    const query: any = {}
    if (from) query.from = from
    if (to) query.to = to

    const flights = await flightsCollection.find(query).toArray()

    return NextResponse.json({
      success: true,
      data: flights,
      count: flights.length,
    })
  } catch (error) {
    console.error("[v0] Error fetching flights:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch flights" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { db } = await connectToDatabase()
    const bookingsCollection = db.collection("bookings")

    const booking = {
      ...body,
      createdAt: new Date(),
      status: "confirmed",
    }

    const result = await bookingsCollection.insertOne(booking)

    return NextResponse.json({
      success: true,
      bookingId: result.insertedId,
      data: booking,
    })
  } catch (error) {
    console.error("[v0] Error creating booking:", error)
    return NextResponse.json({ success: false, error: "Failed to create booking" }, { status: 500 })
  }
}
