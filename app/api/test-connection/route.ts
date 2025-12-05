import { connectToDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    console.log("[v0] Testing MongoDB connection...")
    const { client } = await connectToDatabase()

    // Ping the database to test connection
    const adminDb = client.db("admin")
    const pingResult = await adminDb.command({ ping: 1 })

    console.log("[v0] Ping result:", pingResult)

    return NextResponse.json({
      success: true,
      message: "MongoDB connection successful",
      ping: pingResult,
    })
  } catch (error) {
    console.error("[v0] Connection test failed:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Connection test failed",
        solutions: [
          "1. Go to MongoDB Atlas: https://cloud.mongodb.com",
          "2. Click your project 'krishnadatabase'",
          "3. Click 'Network Access' in left sidebar",
          "4. Click 'Add IP Address'",
          "5. Select 'Allow access from anywhere' (0.0.0.0/0)",
          "6. Click Confirm and wait 2-3 minutes",
          "7. Try again",
        ],
      },
      { status: 500 },
    )
  }
}
