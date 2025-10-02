"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { AdminLayout } from "@/components/admin/admin-layout"
import { ApplicantsTable } from "@/components/admin/applicants-table"
import { Loader2 } from "lucide-react"

export default function AdminApplicantsPage() {
  const [applicants, setApplicants] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  })
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: "",
    status: "ALL",
  })
  const { token } = useAuth()

  useEffect(() => {
    fetchApplicants()
  }, [filters, pagination.page])

  const fetchApplicants = async () => {
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.status !== "ALL" && { status: filters.status }),
        ...(filters.search && { search: filters.search }),
      })

      const response = await fetch(`/api/admin/applicants?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.success) {
        setApplicants(data.applicants)
        setPagination(data.pagination)
      }
    } catch (error) {
      console.error("Error fetching applicants:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (search: string) => {
    setFilters((prev) => ({ ...prev, search }))
    setPagination((prev) => ({ ...prev, page: 1 }))
  }

  const handleStatusFilter = (status: string) => {
    setFilters((prev) => ({ ...prev, status }))
    setPagination((prev) => ({ ...prev, page: 1 }))
  }

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, page }))
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Kelola Pendaftar</h1>
          <p className="text-muted-foreground">Verifikasi dan kelola data pendaftar PPDB</p>
        </div>

        <ApplicantsTable
          applicants={applicants}
          pagination={pagination}
          onSearch={handleSearch}
          onStatusFilter={handleStatusFilter}
          onPageChange={handlePageChange}
        />
      </div>
    </AdminLayout>
  )
}
