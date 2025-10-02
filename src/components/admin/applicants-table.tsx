"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useAuth } from "@/contexts/auth-context"
import { Search, Eye, Download } from "lucide-react"

interface Applicant {
  id: string
  registration_number: string
  full_name: string
  nisn: string
  email: string
  status: string
  average_score: number
  created_at: string
  major_choices: { name: string; priority: number }[]
}

interface ApplicantsTableProps {
  applicants: Applicant[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  onSearch: (search: string) => void
  onStatusFilter: (status: string) => void
  onPageChange: (page: number) => void
}

const statusConfig = {
  PENDING: { label: "Menunggu", className: "status-pending" },
  VERIFIED: { label: "Terverifikasi", className: "status-verified" },
  REJECTED: { label: "Ditolak", className: "status-rejected" },
  PASSED: { label: "Lulus", className: "status-passed" },
  FAILED: { label: "Tidak Lulus", className: "status-failed" },
}

export function ApplicantsTable({
  applicants,
  pagination,
  onSearch,
  onStatusFilter,
  onPageChange,
}: ApplicantsTableProps) {
  const [search, setSearch] = useState("")
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null)
  const { token } = useAuth()

  const handleSearch = (value: string) => {
    setSearch(value)
    onSearch(value)
  }

  const updateStatus = async (applicantId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/applicants/${applicantId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        // Refresh the data
        window.location.reload()
      }
    } catch (error) {
      console.error("Error updating status:", error)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kelola Pendaftar</CardTitle>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama, NISN, atau nomor pendaftaran..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select onValueChange={onStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Semua Status</SelectItem>
              <SelectItem value="PENDING">Menunggu Verifikasi</SelectItem>
              <SelectItem value="VERIFIED">Terverifikasi</SelectItem>
              <SelectItem value="REJECTED">Ditolak</SelectItem>
              <SelectItem value="PASSED">Lulus</SelectItem>
              <SelectItem value="FAILED">Tidak Lulus</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No. Pendaftaran</TableHead>
                <TableHead>Nama Lengkap</TableHead>
                <TableHead>NISN</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Nilai</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal Daftar</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applicants.map((applicant) => (
                <TableRow key={applicant.id}>
                  <TableCell className="font-medium">{applicant.registration_number}</TableCell>
                  <TableCell>{applicant.full_name}</TableCell>
                  <TableCell>{applicant.nisn}</TableCell>
                  <TableCell>{applicant.email}</TableCell>
                  <TableCell>{applicant.average_score}</TableCell>
                  <TableCell>
                    <Badge className={statusConfig[applicant.status as keyof typeof statusConfig]?.className}>
                      {statusConfig[applicant.status as keyof typeof statusConfig]?.label}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(applicant.created_at).toLocaleDateString("id-ID")}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedApplicant(applicant)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Detail Pendaftar</DialogTitle>
                          </DialogHeader>
                          {selectedApplicant && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold">Data Diri</h4>
                                  <div className="space-y-1 text-sm">
                                    <p>
                                      <span className="font-medium">Nama:</span> {selectedApplicant.full_name}
                                    </p>
                                    <p>
                                      <span className="font-medium">NISN:</span> {selectedApplicant.nisn}
                                    </p>
                                    <p>
                                      <span className="font-medium">Email:</span> {selectedApplicant.email}
                                    </p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold">Pilihan Jurusan</h4>
                                  <div className="space-y-1 text-sm">
                                    {selectedApplicant.major_choices.map((choice, index) => (
                                      <p key={index}>
                                        <span className="font-medium">Pilihan {choice.priority}:</span> {choice.name}
                                      </p>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Select onValueChange={(value) => updateStatus(selectedApplicant.id, value)}>
                                  <SelectTrigger className="w-48">
                                    <SelectValue placeholder="Ubah Status" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="PENDING">Menunggu Verifikasi</SelectItem>
                                    <SelectItem value="VERIFIED">Terverifikasi</SelectItem>
                                    <SelectItem value="REJECTED">Ditolak</SelectItem>
                                    <SelectItem value="PASSED">Lulus</SelectItem>
                                    <SelectItem value="FAILED">Tidak Lulus</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-muted-foreground">
            Menampilkan {(pagination.page - 1) * pagination.limit + 1} -{" "}
            {Math.min(pagination.page * pagination.limit, pagination.total)} dari {pagination.total} data
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
            >
              Sebelumnya
            </Button>
            <span className="text-sm">
              Halaman {pagination.page} dari {pagination.totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
