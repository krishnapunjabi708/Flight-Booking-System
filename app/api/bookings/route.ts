import { connectToDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ success: false, error: "userId required" }, { status: 400 })
    }

    const { db } = await connectToDatabase()
    const bookingsCollection = db.collection("bookings")

    const bookings = await bookingsCollection.find({ userId }).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      data: bookings,
      count: bookings.length,
    })
  } catch (error) {
    console.error("[v0] Error fetching bookings:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch bookings" }, { status: 500 })
  }
}
