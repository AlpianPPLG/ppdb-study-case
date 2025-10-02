import { type NextRequest, NextResponse } from "next/server"
import { executeQuery } from "@/lib/database"
import { getUserByToken } from "@/lib/auth"
import { generateUUID } from "@/lib/utils"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const user = await getUserByToken(token)

    if (!user) {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }

    // Get applicant data
    const applicants = (await executeQuery(
      `SELECT a.*, GROUP_CONCAT(CONCAT(m.name, ':', amc.priority) ORDER BY amc.priority) as major_choices
       FROM applicants a
       LEFT JOIN applicant_major_choices amc ON a.id = amc.applicant_id
       LEFT JOIN majors m ON amc.major_id = m.id
       WHERE a.user_id = ?
       GROUP BY a.id`,
      [user.id],
    )) as any[]

    if (applicants.length === 0) {
      return NextResponse.json({ success: true, applicant: null })
    }

    const applicant = applicants[0]

    // Parse major choices
    if (applicant.major_choices) {
      applicant.major_choices = applicant.major_choices.split(",").map((choice: string) => {
        const [name, priority] = choice.split(":")
        return { name, priority: Number.parseInt(priority) }
      })
    } else {
      applicant.major_choices = []
    }

    return NextResponse.json({ success: true, applicant })
  } catch (error) {
    console.error("Get applicant error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const user = await getUserByToken(token)

    if (!user) {
      return NextResponse.json({ success: false, message: "Token tidak valid" }, { status: 401 })
    }

    const data = await request.json()

    // Generate UUID and registration number
    const applicantId = generateUUID()
    const registrationNumber = `PPDB${new Date().getFullYear()}${String(Date.now()).slice(-6)}`

    // Insert applicant data
    await executeQuery(
      `INSERT INTO applicants (
        id, user_id, registration_number, full_name, nisn, birth_place, birth_date,
        gender, address, phone_number, previous_school, average_score,
        parent_name, parent_phone, parent_occupation
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        applicantId,
        user.id,
        registrationNumber,
        data.full_name,
        data.nisn,
        data.birth_place,
        data.birth_date,
        data.gender,
        data.address,
        data.phone_number,
        data.previous_school,
        data.average_score,
        data.parent_name,
        data.parent_phone,
        data.parent_occupation,
      ],
    )

    // Get the created applicant
    const applicants = (await executeQuery("SELECT * FROM applicants WHERE user_id = ?", [user.id])) as any[]

    const applicant = applicants[0]

    // Insert major choices if provided
    if (data.major_choices && data.major_choices.length > 0) {
      for (const choice of data.major_choices) {
        await executeQuery("INSERT INTO applicant_major_choices (applicant_id, major_id, priority) VALUES (?, ?, ?)", [
          applicant.id,
          choice.major_id,
          choice.priority,
        ])
      }
    }

    return NextResponse.json({
      success: true,
      message: "Data pendaftaran berhasil disimpan",
      applicant,
    })
  } catch (error) {
    console.error("Create applicant error:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan sistem" }, { status: 500 })
  }
}
