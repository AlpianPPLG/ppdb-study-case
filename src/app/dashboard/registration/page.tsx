"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { RegistrationForm } from "@/components/dashboard/registration-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"

export default function RegistrationPage() {
  const [applicant, setApplicant] = useState<any>(null)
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

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Formulir Pendaftaran</h1>
          <p className="text-muted-foreground">
            {applicant ? "Data pendaftaran Anda" : "Lengkapi formulir pendaftaran PPDB"}
          </p>
        </div>

        {applicant ? (
          /* Show existing data */
          <Card>
            <CardHeader>
              <CardTitle>Data Pendaftaran</CardTitle>
              <CardDescription>No. Pendaftaran: {applicant.registration_number}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Data Diri</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Nama:</span> {applicant.full_name}
                    </div>
                    <div>
                      <span className="font-medium">NISN:</span> {applicant.nisn}
                    </div>
                    <div>
                      <span className="font-medium">Tempat, Tanggal Lahir:</span> {applicant.birth_place},{" "}
                      {applicant.birth_date}
                    </div>
                    <div>
                      <span className="font-medium">Jenis Kelamin:</span>{" "}
                      {applicant.gender === "LAKI_LAKI" ? "Laki-laki" : "Perempuan"}
                    </div>
                    <div>
                      <span className="font-medium">Alamat:</span> {applicant.address}
                    </div>
                    <div>
                      <span className="font-medium">No. HP:</span> {applicant.phone_number}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Data Pendidikan & Orang Tua</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Asal Sekolah:</span> {applicant.previous_school}
                    </div>
                    <div>
                      <span className="font-medium">Nilai Rata-rata:</span> {applicant.average_score}
                    </div>
                    <div>
                      <span className="font-medium">Nama Orang Tua:</span> {applicant.parent_name}
                    </div>
                    <div>
                      <span className="font-medium">No. HP Orang Tua:</span> {applicant.parent_phone}
                    </div>
                    {applicant.parent_occupation && (
                      <div>
                        <span className="font-medium">Pekerjaan Orang Tua:</span> {applicant.parent_occupation}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-semibold mb-3">Status</h3>
                <Badge className={`status-${applicant.status.toLowerCase()}`}>
                  {applicant.status === "PENDING" && "Menunggu Verifikasi"}
                  {applicant.status === "VERIFIED" && "Terverifikasi"}
                  {applicant.status === "REJECTED" && "Ditolak"}
                  {applicant.status === "PASSED" && "Lulus Seleksi"}
                  {applicant.status === "FAILED" && "Tidak Lulus"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Show registration form */
          <RegistrationForm />
        )}
      </div>
    </DashboardLayout>
  )
}
