import { type NextRequest, NextResponse } from "next/server"
import { put } from "@vercel/blob"
import { verifyToken } from "@/lib/auth"
import { query } from "@/lib/database"
import { generateUUID } from "@/lib/utils"
import { ResultSetHeader } from "mysql2"

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const documentType = formData.get("documentType") as string
    const applicantId = formData.get("applicantId") as string

    if (!file || !documentType || !applicantId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate file type and size
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"]
    const maxSize = 5 * 1024 * 1024 // 5MB

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 })
    }

    if (file.size > maxSize) {
      return NextResponse.json({ error: "File too large" }, { status: 400 })
    }

    // Upload to Vercel Blob
    const blob = await put(
      `documents/${applicantId}/${documentType}-${Date.now()}.${file.name.split(".").pop()}`,
      file,
      {
        access: "public",
      },
    )

    // Save document info to database
    const documentId = generateUUID()
    const result = (await query(
      "INSERT INTO applicant_documents (id, applicant_id, document_type, file_name, file_url, file_size) VALUES (?, ?, ?, ?, ?, ?)",
      [documentId, applicantId, documentType, file.name, blob.url, file.size],
    )) as ResultSetHeader

    return NextResponse.json({
      success: true,
      document: {
        id: documentId,
        fileName: file.name,
        fileUrl: blob.url,
        documentType,
      },
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}
