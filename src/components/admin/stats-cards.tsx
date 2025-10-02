"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCheck, UserX, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  stats: {
    total_applicants: number
    status_breakdown: { status: string; count: number }[]
    score_statistics: {
      avg_score: number
      high_score_count: number
    }
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const getStatusCount = (status: string) => {
    return stats.status_breakdown.find((s) => s.status === status)?.count || 0
  }

  const cards = [
    {
      title: "Total Pendaftar",
      value: stats.total_applicants,
      icon: Users,
      description: "Jumlah seluruh pendaftar",
      color: "text-blue-600",
    },
    {
      title: "Terverifikasi",
      value: getStatusCount("VERIFIED"),
      icon: UserCheck,
      description: "Data sudah diverifikasi",
      color: "text-green-600",
    },
    {
      title: "Menunggu Verifikasi",
      value: getStatusCount("PENDING"),
      icon: UserX,
      description: "Perlu ditinjau admin",
      color: "text-yellow-600",
    },
    {
      title: "Nilai Tinggi (≥8.0)",
      value: stats.score_statistics.high_score_count || 0,
      icon: TrendingUp,
      description: `Rata-rata: ${stats.score_statistics.avg_score?.toFixed(2) || 0}`,
      color: "text-purple-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
