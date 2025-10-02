"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import DocumentUpload from "@/components/dashboard/document-upload"

interface Document {
  id: number
  document_type: string
  file_name: string
  file_url: string
  status: "pending" | "approved" | "rejected"
  verification_notes?: string
  created_at: string
}

export default function DocumentsPage() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)

  const fetchDocuments = async () => {
    if (!user?.applicantId) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${user.applicantId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setDocuments(data.documents)
      }
    } catch (error) {
      console.error("Fetch documents error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDocuments()
  }, [user])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center py-8">Loading documents...</div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dokumen Pendaftaran</h1>
          <p className="text-muted-foreground">Upload dan kelola dokumen yang diperlukan untuk pendaftaran</p>
        </div>

        <DocumentUpload
          applicantId={user?.applicantId || ""}
          documents={documents}
          onDocumentUploaded={fetchDocuments}
        />
      </div>
    </DashboardLayout>
  )
}
