import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { query } from "@/lib/database"

export async function PUT(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const { documentId, status, notes } = await request.json()

    await query(
      "UPDATE documents SET status = ?, verification_notes = ?, verified_at = NOW(), verified_by = ? WHERE id = ?",
      [status, notes, decoded.userId, documentId],
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Document verification error:", error)
    return NextResponse.json({ error: "Verification failed" }, { status: 500 })
  }
}
