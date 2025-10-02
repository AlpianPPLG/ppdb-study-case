import { type NextRequest, NextResponse } from "next/server"
import { getUserByToken } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const user = await getUserByToken(token)

    if (user) {
      return NextResponse.json({ success: true, user })
    } else {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }
  } catch (error) {
    console.error("Validate token API error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}
