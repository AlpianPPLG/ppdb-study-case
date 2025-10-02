"use client"

import AdminLayout from "@/components/admin/admin-layout"
import DocumentVerification from "@/components/admin/document-verification"

export default function AdminDocumentsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Verifikasi Dokumen</h1>
          <p className="text-muted-foreground">Verifikasi dan kelola dokumen pendaftaran siswa</p>
        </div>

        <DocumentVerification />
      </div>
    </AdminLayout>
  )
}
