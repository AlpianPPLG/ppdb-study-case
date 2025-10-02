import { NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"

export async function GET() {
  try {
    const majors = (await executeQuery("SELECT * FROM majors WHERE is_active = TRUE ORDER BY name")) as any[]

    return NextResponse.json({ success: true, majors })
  } catch (error) {
    console.error("Get majors error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}
