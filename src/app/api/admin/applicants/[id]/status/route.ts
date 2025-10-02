import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"
import { getUserByToken } from "@/lib/auth"
import { generateUUID } from "@/lib/utils"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const user = await getUserByToken(token)

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ success: false, message: "Akses ditolak" }, { status: 403 })
    }

    const { status } = await request.json()
    const applicantId = params.id

    if (!["PENDING", "VERIFIED", "REJECTED", "PASSED", "FAILED"].includes(status)) {
      return NextResponse.json({ success: false, message: "Status tidak valid" }, { status: 400 })
    }

    // Update applicant status
    await executeQuery("UPDATE applicants SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", [
      status,
      applicantId,
    ])

    // Log activity
    const logId = generateUUID()
    await executeQuery("INSERT INTO activity_logs (id, user_id, action, description) VALUES (?, ?, ?, ?)", [
      logId,
      user.id,
      "UPDATE_APPLICANT_STATUS",
      `Changed applicant ${applicantId} status to ${status}`,
    ])

    return NextResponse.json({
      success: true,
      message: "Status berhasil diperbarui",
    })
  } catch (error) {
    console.error("Update applicant status error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}
