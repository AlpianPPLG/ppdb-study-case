"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileText, Upload, Clock, CheckCircle, XCircle, AlertCircle, Calendar, User } from "lucide-react"
import Link from "next/link"

interface Applicant {
  id: string
  registration_number: string
  full_name: string
  status: "PENDING" | "VERIFIED" | "REJECTED" | "PASSED" | "FAILED"
  created_at: string
  major_choices: { name: string; priority: number }[]
}

const statusConfig = {
  PENDING: {
    label: "Menunggu Verifikasi",
    icon: Clock,
    className: "status-pending",
    description: "Data Anda sedang dalam proses verifikasi oleh admin",
  },
  VERIFIED: {
    label: "Terverifikasi",
    icon: CheckCircle,
    className: "status-verified",
    description: "Data Anda telah diverifikasi dan memenuhi syarat",
  },
  REJECTED: {
    label: "Ditolak",
    icon: XCircle,
    className: "status-rejected",
    description: "Data Anda tidak memenuhi syarat atau perlu diperbaiki",
  },
  PASSED: {
    label: "Lulus Seleksi",
    icon: CheckCircle,
    className: "status-passed",
    description: "Selamat! Anda lulus seleksi PPDB",
  },
  FAILED: {
    label: "Tidak Lulus",
    icon: XCircle,
    className: "status-failed",
    description: "Maaf, Anda belum berhasil dalam seleksi kali ini",
  },
}

export default function DashboardPage() {
  const [applicant, setApplicant] = useState<Applicant | null>(null)
  const [loading, setLoading] = useState(true)
  const { token } = useAuth()

  useEffect(() => {
    fetchApplicantData()
  }, [])

  const fetchApplicantData = async () => {
    try {
      const response = await fetch("/api/applicants", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.success) {
        setApplicant(data.applicant)
      }
    } catch (error) {
      console.error("Error fetching applicant data:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Selamat datang di sistem PPDB Online</p>
        </div>

        {!applicant ? (
          /* No Registration Yet */
          <div className="space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Anda belum melakukan pendaftaran. Silakan lengkapi formulir pendaftaran terlebih dahulu.
              </AlertDescription>
            </Alert>

            <Card>
              <CardHeader>
                <CardTitle>Mulai Pendaftaran</CardTitle>
                <CardDescription>Lengkapi formulir pendaftaran untuk memulai proses PPDB</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Isi Formulir</h3>
                        <p className="text-sm text-muted-foreground">Data diri & pendidikan</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <Upload className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Upload Dokumen</h3>
                        <p className="text-sm text-muted-foreground">Berkas persyaratan</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <CheckCircle className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Verifikasi</h3>
                        <p className="text-sm text-muted-foreground">Menunggu konfirmasi</p>
                      </div>
                    </div>
                  </div>
                  <Link href="/dashboard/registration">
                    <Button size="lg" className="w-full md:w-auto">
                      Mulai Pendaftaran
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Registration Status */
          <div className="space-y-6">
            {/* Status Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Status Pendaftaran</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{applicant.full_name}</h3>
                      <p className="text-muted-foreground">No. Pendaftaran: {applicant.registration_number}</p>
                    </div>
                    <Badge className={statusConfig[applicant.status].className}>
                      {statusConfig[applicant.status].label}
                    </Badge>
                  </div>

                  <Alert>
                    {(() => {
                      const IconComponent = statusConfig[applicant.status].icon;
                      return (
                        <>
                          {IconComponent && <IconComponent className="h-4 w-4" />}
                          <AlertDescription>{statusConfig[applicant.status].description}</AlertDescription>
                        </>
                      );
                    })()}
                  </Alert>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Formulir</h3>
                      <p className="text-sm text-muted-foreground">Lihat data pendaftaran</p>
                    </div>
                  </div>
                  <Link href="/dashboard/registration">
                    <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                      Lihat Detail
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-2">
                    <Upload className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Dokumen</h3>
                      <p className="text-sm text-muted-foreground">Upload berkas</p>
                    </div>
                  </div>
                  <Link href="/dashboard/documents">
                    <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                      Kelola Dokumen
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Jadwal</h3>
                      <p className="text-sm text-muted-foreground">Timeline penting</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                    Lihat Jadwal
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Pengumuman</h3>
                      <p className="text-sm text-muted-foreground">Hasil seleksi</p>
                    </div>
                  </div>
                  <Link href="/announcement">
                    <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                      Cek Hasil
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Major Choices */}
            {applicant.major_choices && applicant.major_choices.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Pilihan Jurusan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {applicant.major_choices.map((choice, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <span className="font-medium">Pilihan {choice.priority}</span>
                          <p className="text-sm text-muted-foreground">{choice.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
