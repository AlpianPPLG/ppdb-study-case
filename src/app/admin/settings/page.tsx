"use client"

import AdminLayout from "@/components/admin/admin-layout"
import SettingsForm from "@/components/admin/settings-form"

export default function AdminSettingsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Pengaturan PPDB</h1>
          <p className="text-muted-foreground">Kelola konfigurasi sistem PPDB online</p>
        </div>

        <SettingsForm />
      </div>
    </AdminLayout>
  )
}
