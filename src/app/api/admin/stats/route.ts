import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"
import { getUserByToken } from "@/lib/auth"

export async function GET(request: NextRequest) {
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

    // Get total applicants
    const totalApplicants = (await executeQuery("SELECT COUNT(*) as count FROM applicants")) as any[]

    // Get applicants by status
    const statusStats = (await executeQuery(
      "SELECT status, COUNT(*) as count FROM applicants GROUP BY status",
    )) as any[]

    // Get applicants by major
    const majorStats = (await executeQuery(
      `SELECT m.name, COUNT(amc.applicant_id) as count 
       FROM majors m 
       LEFT JOIN applicant_major_choices amc ON m.id = amc.major_id AND amc.priority = 1
       GROUP BY m.id, m.name
       ORDER BY count DESC`,
    )) as any[]

    // Get daily registrations (last 7 days)
    const dailyStats = (await executeQuery(
      `SELECT DATE(created_at) as date, COUNT(*) as count 
       FROM applicants 
       WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
       GROUP BY DATE(created_at)
       ORDER BY date DESC`,
    )) as any[]

    // Get average score statistics
    const scoreStats = (await executeQuery(
      `SELECT 
         AVG(average_score) as avg_score,
         MIN(average_score) as min_score,
         MAX(average_score) as max_score,
         COUNT(CASE WHEN average_score >= 8.0 THEN 1 END) as high_score_count
       FROM applicants 
       WHERE average_score IS NOT NULL`,
    )) as any[]

    return NextResponse.json({
      success: true,
      stats: {
        total_applicants: totalApplicants[0]?.count || 0,
        status_breakdown: statusStats,
        major_distribution: majorStats,
        daily_registrations: dailyStats,
        score_statistics: scoreStats[0] || {},
      },
    })
  } catch (error) {
    console.error("Get admin stats error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}
