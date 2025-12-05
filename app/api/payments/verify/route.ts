import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import crypto from "crypto"

const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "KDu91NRN4IaYVaIuIvJWDdWZ"

export async function POST(request: NextRequest) {
  try {
    const { razorpayPaymentId, razorpayOrderId, razorpaySignature, bookingRef, amount } = await request.json()

    // Verify Razorpay signature
    const body = `${razorpayOrderId}|${razorpayPaymentId}`
    const expectedSignature = crypto.createHmac("sha256", RAZORPAY_KEY_SECRET).update(body).digest("hex")

    const isSignatureValid = expectedSignature === razorpaySignature

    if (!isSignatureValid) {
      console.error("[v0] Invalid Razorpay signature")
      return NextResponse.json({ success: false, error: "Payment verification failed" }, { status: 400 })
    }

    // Connect to MongoDB and update booking
    const { db } = await connectToDatabase()
    const bookingsCollection = db.collection("bookings")
    const paymentsCollection = db.collection("payments")

    // Update payment status
    await paymentsCollection.updateOne(
      { orderId: razorpayOrderId },
      {
        $set: {
          status: "paid",
          paymentId: razorpayPaymentId,
          signature: razorpaySignature,
          verifiedAt: new Date(),
        },
      },
    )

    // Update booking status
    await bookingsCollection.updateOne(
      { bookingRef },
      {
        $set: {
          status: "confirmed",
          paymentId: razorpayPaymentId,
          paidAt: new Date(),
        },
      },
    )

    return NextResponse.json({
      success: true,
      bookingRef,
      paymentId: razorpayPaymentId,
      amount,
      message: "Payment verified successfully",
    })
  } catch (error) {
    console.error("[v0] Payment verification error:", error)
    return NextResponse.json({ success: false, error: "Payment verification failed" }, { status: 500 })
  }
}
