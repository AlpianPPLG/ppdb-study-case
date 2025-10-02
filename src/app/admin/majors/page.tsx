"use client"

import AdminLayout from "@/components/admin/admin-layout"
import MajorsManagement from "@/components/admin/majors-management"

export default function AdminMajorsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <MajorsManagement />
      </div>
    </AdminLayout>
  )
}
