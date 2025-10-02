"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle, XCircle, Clock } from "lucide-react"
import { toast } from "sonner"

interface Document {
  id: number
  document_type: string
  file_name: string
  file_url: string
  status: "pending" | "approved" | "rejected"
  verification_notes?: string
  created_at: string
}

interface DocumentUploadProps {
  applicantId: string
  documents: Document[]
  onDocumentUploaded: () => void
}

const documentTypes = [
  { value: "ijazah", label: "Ijazah/Sertifikat Kelulusan" },
  { value: "rapor", label: "Rapor Semester Terakhir" },
  { value: "ktp", label: "KTP/Kartu Identitas" },
  { value: "kk", label: "Kartu Keluarga" },
  { value: "akta", label: "Akta Kelahiran" },
  { value: "foto", label: "Pas Foto 3x4" },
  { value: "surat_sehat", label: "Surat Keterangan Sehat" },
  { value: "surat_kelakuan", label: "Surat Keterangan Kelakuan Baik" },
]

export default function DocumentUpload({ applicantId, documents, onDocumentUploaded }: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [selectedType, setSelectedType] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first")
      return
    }

    setUploading(true)
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success("Document uploaded successfully!")
      setSelectedFile(null)
    } catch (error) {
      toast.error("Failed to upload document")
    } finally {
      setUploading(false)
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

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Dokumen
          </CardTitle>
          <CardDescription>Upload dokumen yang diperlukan untuk pendaftaran</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="documentType">Jenis Dokumen</Label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih jenis dokumen" />
                </SelectTrigger>
                <SelectContent>
                  {documentTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="file">File Dokumen</Label>
              <Input
                id="file"
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                disabled={uploading || !selectedType}
              />
            </div>
          </div>
          <Button onClick={handleUpload} disabled={uploading || !selectedFile}>
            {uploading ? "Mengupload dokumen..." : "Upload"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Dokumen yang Diupload
          </CardTitle>
        </CardHeader>
        <CardContent>
          {documents.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">Belum ada dokumen yang diupload</div>
          ) : (
            <div className="space-y-4">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(doc.status)}
                    <div>
                      <div className="font-medium">{doc.file_name}</div>
                      <div className="text-sm text-muted-foreground">
                        {documentTypes.find((t) => t.value === doc.document_type)?.label}
                      </div>
                      {doc.verification_notes && (
                        <div className="text-sm text-muted-foreground mt-1">Catatan: {doc.verification_notes}</div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(doc.status)}
                    <Button variant="outline" size="sm" onClick={() => window.open(doc.file_url, "_blank")}>
                      Lihat
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
