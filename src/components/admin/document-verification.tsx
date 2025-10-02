"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, CheckCircle, XCircle, Clock, Eye } from "lucide-react"
import { toast } from "sonner"

interface Document {
  id: number
  applicant_id: number
  document_type: string
  file_name: string
  file_url: string
  status: "pending" | "approved" | "rejected"
  verification_notes?: string
  created_at: string
  applicant_name: string
}

export default function DocumentVerification() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState<number | null>(null)
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)
  const [verificationStatus, setVerificationStatus] = useState("")
  const [verificationNotes, setVerificationNotes] = useState("")

  const documentTypes = {
    ijazah: "Ijazah/Sertifikat Kelulusan",
    rapor: "Rapor Semester Terakhir",
    ktp: "KTP/Kartu Identitas",
    kk: "Kartu Keluarga",
    akta: "Akta Kelahiran",
    foto: "Pas Foto 3x4",
    surat_sehat: "Surat Keterangan Sehat",
    surat_kelakuan: "Surat Keterangan Kelakuan Baik",
  }

  useEffect(() => {
    fetchDocuments()
  }, [])

  const fetchDocuments = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/admin/documents", {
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

  const handleVerification = async () => {
    if (!selectedDoc || !verificationStatus) return

    setVerifying(selectedDoc.id)

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/admin/documents/verify", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          documentId: selectedDoc.id,
          status: verificationStatus,
          notes: verificationNotes,
        }),
      })

      if (response.ok) {
        toast.success("Document verification updated")
        fetchDocuments()
        setSelectedDoc(null)
        setVerificationStatus("")
        setVerificationNotes("")
      } else {
        throw new Error("Verification failed")
      }
    } catch (error) {
      toast.error("Failed to update verification")
    } finally {
      setVerifying(null)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge variant="default" className="bg-green-500">
            Disetujui
          </Badge>
        )
      case "rejected":
        return <Badge variant="destructive">Ditolak</Badge>
      default:
        return <Badge variant="secondary">Menunggu Verifikasi</Badge>
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading documents...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Verifikasi Dokumen
        </CardTitle>
      </CardHeader>
      <CardContent>
        {documents.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">Tidak ada dokumen untuk diverifikasi</div>
        ) : (
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(doc.status)}
                  <div>
                    <div className="font-medium">{doc.file_name}</div>
                    <div className="text-sm text-muted-foreground">
                      {documentTypes[doc.document_type as keyof typeof documentTypes]} - {doc.applicant_name}
                    </div>
                    {doc.verification_notes && (
                      <div className="text-sm text-muted-foreground mt-1">Catatan: {doc.verification_notes}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(doc.status)}
                  <Button variant="outline" size="sm" onClick={() => window.open(doc.file_url, "_blank")}>
                    <Eye className="h-4 w-4 mr-1" />
                    Lihat
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedDoc(doc)
                          setVerificationStatus(doc.status)
                          setVerificationNotes(doc.verification_notes || "")
                        }}
                      >
                        Verifikasi
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Verifikasi Dokumen</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <div className="font-medium">{selectedDoc?.file_name}</div>
                          <div className="text-sm text-muted-foreground">
                            {selectedDoc && documentTypes[selectedDoc.document_type as keyof typeof documentTypes]}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Status Verifikasi</label>
                          <Select value={verificationStatus} onValueChange={setVerificationStatus}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Menunggu Verifikasi</SelectItem>
                              <SelectItem value="approved">Disetujui</SelectItem>
                              <SelectItem value="rejected">Ditolak</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Catatan Verifikasi</label>
                          <Textarea
                            value={verificationNotes}
                            onChange={(e) => setVerificationNotes(e.target.value)}
                            placeholder="Tambahkan catatan verifikasi..."
                          />
                        </div>
                        <Button
                          onClick={handleVerification}
                          disabled={verifying === selectedDoc?.id}
                          className="w-full"
                        >
                          {verifying === selectedDoc?.id ? "Menyimpan..." : "Simpan Verifikasi"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
