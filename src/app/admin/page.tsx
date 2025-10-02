"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { AdminLayout } from "@/components/admin/admin-layout"
import { StatsCards } from "@/components/admin/stats-cards"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, TrendingUp, Users, Calendar } from "lucide-react"

interface AdminStats {
  total_applicants: number
  status_breakdown: { status: string; count: number }[]
  major_distribution: { name: string; count: number }[]
  daily_registrations: { date: string; count: number }[]
  score_statistics: {
    avg_score: number
    min_score: number
    max_score: number
    high_score_count: number
  }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)
  const { token } = useAuth()

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()
      if (data.success) {
        setStats(data.stats)
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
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

  if (!stats) {
    return (
      <AdminLayout>
        <div className="text-center">
          <p>Gagal memuat data statistik</p>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard Admin</h1>
          <p className="text-muted-foreground">Ringkasan data PPDB Online</p>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Charts and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Major Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Distribusi Pilihan Jurusan
              </CardTitle>
              <CardDescription>Jurusan yang paling diminati (pilihan pertama)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.major_distribution.slice(0, 5).map((major, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="font-medium">{major.name}</span>
                    </div>
                    <Badge variant="secondary">{major.count} pendaftar</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Registrations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Pendaftaran Harian
              </CardTitle>
              <CardDescription>Jumlah pendaftar dalam 7 hari terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stats.daily_registrations.map((day, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {new Date(day.date).toLocaleDateString("id-ID", {
                        weekday: "long",
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{
                            width: `${Math.max((day.count / Math.max(...stats.daily_registrations.map((d) => d.count))) * 100, 5)}%`,
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium w-8 text-right">{day.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Status Pendaftaran
            </CardTitle>
            <CardDescription>Breakdown status seluruh pendaftar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {stats.status_breakdown.map((status, index) => (
                <div key={index} className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold">{status.count}</div>
                  <div className="text-sm text-muted-foreground">
                    {status.status === "PENDING" && "Menunggu"}
                    {status.status === "VERIFIED" && "Terverifikasi"}
                    {status.status === "REJECTED" && "Ditolak"}
                    {status.status === "PASSED" && "Lulus"}
                    {status.status === "FAILED" && "Tidak Lulus"}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
