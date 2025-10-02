import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { query } from "@/lib/database"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const { name, description, capacity, requirements } = await request.json()

    await query("UPDATE majors SET name = ?, description = ?, capacity = ?, requirements = ? WHERE id = ?", [
      name,
      description,
      capacity,
      requirements,
      params.id,
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Update major error:", error)
    return NextResponse.json({ error: "Failed to update major" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    await query("DELETE FROM majors WHERE id = ?", [params.id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete major error:", error)
    return NextResponse.json({ error: "Failed to delete major" }, { status: 500 })
  }
}
