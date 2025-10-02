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

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const status = searchParams.get("status")
    const search = searchParams.get("search")
    const offset = (page - 1) * limit

    // Build query conditions
    const whereConditions = []
    const queryParams = []

    if (status && status !== "ALL") {
      whereConditions.push("a.status = ?")
      queryParams.push(status)
    }

    if (search) {
      whereConditions.push("(a.full_name LIKE ? OR a.nisn LIKE ? OR a.registration_number LIKE ?)")
      queryParams.push(`%${search}%`, `%${search}%`, `%${search}%`)
    }

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(" AND ")}` : ""

    // Get applicants with pagination
    const applicants = (await executeQuery(
      `SELECT 
         a.*,
         u.email,
         GROUP_CONCAT(CONCAT(m.name, ':', amc.priority) ORDER BY amc.priority) as major_choices
       FROM applicants a
       JOIN users u ON a.user_id = u.id
       LEFT JOIN applicant_major_choices amc ON a.id = amc.applicant_id
       LEFT JOIN majors m ON amc.major_id = m.id
       ${whereClause}
       GROUP BY a.id
       ORDER BY a.created_at DESC
       LIMIT ? OFFSET ?`,
      [...queryParams, limit, offset],
    )) as any[]

    // Get total count
    const totalCount = (await executeQuery(
      `SELECT COUNT(DISTINCT a.id) as count 
       FROM applicants a
       JOIN users u ON a.user_id = u.id
       ${whereClause}`,
      queryParams,
    )) as any[]

    // Parse major choices
    const processedApplicants = applicants.map((applicant) => ({
      ...applicant,
      major_choices: applicant.major_choices
        ? applicant.major_choices.split(",").map((choice: string) => {
            const [name, priority] = choice.split(":")
            return { name, priority: Number.parseInt(priority) }
          })
        : [],
    }))

    return NextResponse.json({
      success: true,
      applicants: processedApplicants,
      pagination: {
        page,
        limit,
        total: totalCount[0]?.count || 0,
        totalPages: Math.ceil((totalCount[0]?.count || 0) / limit),
      },
    })
  } catch (error) {
    console.error("Get admin applicants error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}
