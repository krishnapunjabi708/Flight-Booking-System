import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_RZjqCnpeJptLel"
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "KDu91NRN4IaYVaIuIvJWDdWZ"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { amount, currency = "INR", bookingId } = body

    console.log("[v0] Creating Razorpay order:", { amount, currency, bookingId })

    if (!amount || !bookingId) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const razorpayResponse = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString("base64")}`,
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Amount in paise
        currency,
        receipt: bookingId,
        notes: {
          bookingId,
          description: "Flight Booking Payment",
        },
      }),
    })

    const razorpayData = await razorpayResponse.json()

    if (!razorpayData.id) {
      console.error("[v0] Razorpay error:", razorpayData)
      return NextResponse.json({ success: false, error: "Failed to create Razorpay order" }, { status: 500 })
    }

    // Save order to MongoDB
    const { db } = await connectToDatabase()
    const paymentsCollection = db.collection("payments")

    const payment = {
      orderId: razorpayData.id,
      bookingId,
      amount,
      currency,
      status: "created",
      razorpayOrderId: razorpayData.id,
      createdAt: new Date(),
    }

    await paymentsCollection.insertOne(payment)

    console.log("[v0] Order created:", razorpayData.id)

    return NextResponse.json({
      success: true,
      orderId: razorpayData.id,
      amount,
      currency,
      key: RAZORPAY_KEY_ID,
    })
  } catch (error) {
    console.error("[v0] Payment creation error:", error)
    return NextResponse.json({ success: false, error: "Payment creation failed" }, { status: 500 })
  }
}
