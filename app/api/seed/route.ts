import { connectToDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function POST() {
  try {
    console.log("[v0] Starting seed operation...")

    let db
    try {
      console.log("[v0] Attempting MongoDB connection...")
      const connection = await connectToDatabase()
      db = connection.db
      console.log("[v0] MongoDB connection successful")
    } catch (connectionError) {
      console.error("[v0] MongoDB connection error:", connectionError)
      return NextResponse.json(
        {
          success: false,
          error:
            "MongoDB connection failed. Please ensure: 1) MongoDB Atlas IP whitelist includes 0.0.0.0/0, 2) Credentials are correct, 3) Network access is allowed",
          details: connectionError instanceof Error ? connectionError.message : String(connectionError),
        },
        { status: 500 },
      )
    }

    const flightsCollection = db.collection("flights")

    console.log("[v0] Clearing existing flights...")
    const deleteResult = await flightsCollection.deleteMany({})
    console.log("[v0] Deleted flights:", deleteResult.deletedCount)

    const flightData = [
      // Delhi (DEL) to Mumbai (BOM)
      {
        id: "AI101",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Delhi",
        arrival: "Mumbai",
        departTime: "08:00 AM",
        arrivalTime: "10:15 AM",
        duration: "2h 15m",
        price: 4500,
        seats: 12,
        stops: 0,
        from: "DEL",
        to: "BOM",
        date: new Date("2025-12-15"),
      },
      {
        id: "SG102",
        airline: "SpiceJet",
        airlineCode: "SG",
        departure: "Delhi",
        arrival: "Mumbai",
        departTime: "02:30 PM",
        arrivalTime: "04:45 PM",
        duration: "2h 15m",
        price: 3200,
        seats: 8,
        stops: 0,
        from: "DEL",
        to: "BOM",
        date: new Date("2025-12-15"),
      },
      {
        id: "I5103",
        airline: "IndiGo",
        airlineCode: "I5",
        departure: "Delhi",
        arrival: "Mumbai",
        departTime: "06:00 PM",
        arrivalTime: "08:15 PM",
        duration: "2h 15m",
        price: 3800,
        seats: 15,
        stops: 0,
        from: "DEL",
        to: "BOM",
        date: new Date("2025-12-15"),
      },
      // Delhi (DEL) to Bangalore (BLR)
      {
        id: "AI201",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Delhi",
        arrival: "Bangalore",
        departTime: "07:30 AM",
        arrivalTime: "10:00 AM",
        duration: "2h 30m",
        price: 5200,
        seats: 10,
        stops: 0,
        from: "DEL",
        to: "BLR",
        date: new Date("2025-12-15"),
      },
      {
        id: "SG202",
        airline: "SpiceJet",
        airlineCode: "SG",
        departure: "Delhi",
        arrival: "Bangalore",
        departTime: "11:00 AM",
        arrivalTime: "01:30 PM",
        duration: "2h 30m",
        price: 3500,
        seats: 20,
        stops: 0,
        from: "DEL",
        to: "BLR",
        date: new Date("2025-12-15"),
      },
      {
        id: "I5203",
        airline: "IndiGo",
        airlineCode: "I5",
        departure: "Delhi",
        arrival: "Bangalore",
        departTime: "03:00 PM",
        arrivalTime: "05:30 PM",
        duration: "2h 30m",
        price: 4200,
        seats: 18,
        stops: 0,
        from: "DEL",
        to: "BLR",
        date: new Date("2025-12-15"),
      },
      // Mumbai (BOM) to Bangalore (BLR)
      {
        id: "I5301",
        airline: "IndiGo",
        airlineCode: "I5",
        departure: "Mumbai",
        arrival: "Bangalore",
        departTime: "09:00 AM",
        arrivalTime: "11:00 AM",
        duration: "2h 00m",
        price: 4200,
        seats: 18,
        stops: 0,
        from: "BOM",
        to: "BLR",
        date: new Date("2025-12-15"),
      },
      {
        id: "AI302",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Mumbai",
        arrival: "Bangalore",
        departTime: "01:00 PM",
        arrivalTime: "03:00 PM",
        duration: "2h 00m",
        price: 5500,
        seats: 5,
        stops: 0,
        from: "BOM",
        to: "BLR",
        date: new Date("2025-12-15"),
      },
      // Delhi (DEL) to Hyderabad (HYD)
      {
        id: "AI401",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Delhi",
        arrival: "Hyderabad",
        departTime: "09:00 AM",
        arrivalTime: "12:30 PM",
        duration: "3h 30m",
        price: 6500,
        seats: 14,
        stops: 0,
        from: "DEL",
        to: "HYD",
        date: new Date("2025-12-15"),
      },
      {
        id: "SG402",
        airline: "SpiceJet",
        airlineCode: "SG",
        departure: "Delhi",
        arrival: "Hyderabad",
        departTime: "04:00 PM",
        arrivalTime: "07:30 PM",
        duration: "3h 30m",
        price: 4800,
        seats: 22,
        stops: 0,
        from: "DEL",
        to: "HYD",
        date: new Date("2025-12-15"),
      },
      // Mumbai (BOM) to Hyderabad (HYD)
      {
        id: "I5501",
        airline: "IndiGo",
        airlineCode: "I5",
        departure: "Mumbai",
        arrival: "Hyderabad",
        departTime: "06:00 AM",
        arrivalTime: "08:15 AM",
        duration: "2h 15m",
        price: 3900,
        seats: 16,
        stops: 0,
        from: "BOM",
        to: "HYD",
        date: new Date("2025-12-15"),
      },
      // Bangalore (BLR) to Hyderabad (HYD)
      {
        id: "AI601",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Bangalore",
        arrival: "Hyderabad",
        departTime: "10:00 AM",
        arrivalTime: "11:30 AM",
        duration: "1h 30m",
        price: 2800,
        seats: 25,
        stops: 0,
        from: "BLR",
        to: "HYD",
        date: new Date("2025-12-15"),
      },
      // Delhi (DEL) to Kolkata (CCU)
      {
        id: "AI701",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Delhi",
        arrival: "Kolkata",
        departTime: "08:30 AM",
        arrivalTime: "11:00 AM",
        duration: "2h 30m",
        price: 6200,
        seats: 11,
        stops: 0,
        from: "DEL",
        to: "CCU",
        date: new Date("2025-12-15"),
      },
      // Delhi (DEL) to Kochi (COK)
      {
        id: "I5801",
        airline: "IndiGo",
        airlineCode: "I5",
        departure: "Delhi",
        arrival: "Kochi",
        departTime: "07:00 AM",
        arrivalTime: "11:15 AM",
        duration: "4h 15m",
        price: 7500,
        seats: 9,
        stops: 1,
        from: "DEL",
        to: "COK",
        date: new Date("2025-12-15"),
      },
      // Mumbai (BOM) to Chennai (MAA)
      {
        id: "SG901",
        airline: "SpiceJet",
        airlineCode: "SG",
        departure: "Mumbai",
        arrival: "Chennai",
        departTime: "03:00 PM",
        arrivalTime: "06:15 PM",
        duration: "3h 15m",
        price: 5400,
        seats: 17,
        stops: 0,
        from: "BOM",
        to: "MAA",
        date: new Date("2025-12-15"),
      },
      // Bangalore (BLR) to Chennai (MAA)
      {
        id: "AI1001",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Bangalore",
        arrival: "Chennai",
        departTime: "02:00 PM",
        arrivalTime: "03:30 PM",
        duration: "1h 30m",
        price: 3200,
        seats: 20,
        stops: 0,
        from: "BLR",
        to: "MAA",
        date: new Date("2025-12-15"),
      },
      // Bangalore (BLR) to Kolkata (CCU)
      {
        id: "I51101",
        airline: "IndiGo",
        airlineCode: "I5",
        departure: "Bangalore",
        arrival: "Kolkata",
        departTime: "05:30 AM",
        arrivalTime: "09:30 AM",
        duration: "4h 00m",
        price: 6800,
        seats: 13,
        stops: 0,
        from: "BLR",
        to: "CCU",
        date: new Date("2025-12-15"),
      },
      // Mumbai (BOM) to Kochi (COK)
      {
        id: "AI1201",
        airline: "Air India",
        airlineCode: "AI",
        departure: "Mumbai",
        arrival: "Kochi",
        departTime: "10:00 AM",
        arrivalTime: "01:00 PM",
        duration: "3h 00m",
        price: 4600,
        seats: 19,
        stops: 0,
        from: "BOM",
        to: "COK",
        date: new Date("2025-12-15"),
      },
    ]

    console.log("[v0] Inserting new flight data...")
    const result = await flightsCollection.insertMany(flightData)
    console.log("[v0] Inserted flights:", result.insertedIds.length)

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${result.insertedIds.length} flights`,
      flights: result.insertedIds.length,
    })
  } catch (error) {
    console.error("[v0] Seeding error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
        type: error instanceof Error ? error.constructor.name : typeof error,
      },
      { status: 500 },
    )
  }
}
