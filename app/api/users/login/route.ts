import { connectToDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"
import * as crypto from "crypto"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ success: false, error: "Email and password required" }, { status: 400 })
    }

    const { db } = await connectToDatabase()
    const usersCollection = db.collection("users")

    const user = await usersCollection.findOne({ email })
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 401 })
    }

    const hashedPassword = crypto.createHash("sha256").update(password).digest("hex")

    if (user.password !== hashedPassword) {
      return NextResponse.json({ success: false, error: "Invalid password" }, { status: 401 })
    }

    return NextResponse.json({
      success: true,
      userId: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token: "mock_token_" + Date.now(),
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ success: false, error: "Login failed" }, { status: 500 })
  }
}
