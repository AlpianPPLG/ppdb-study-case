import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { query } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const documents = await query(`
      SELECT d.*, a.full_name as applicant_name 
      FROM documents d 
      JOIN applicants a ON d.applicant_id = a.id 
      ORDER BY d.created_at DESC
    `)

    return NextResponse.json({ documents })
  } catch (error) {
    console.error("Fetch admin documents error:", error)
    return NextResponse.json({ error: "Failed to fetch documents" }, { status: 500 })
  }
}
