import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "PPDB Online - Sistem Pendaftaran Siswa Baru",
  description:
    "Platform digital untuk Penerimaan Peserta Didik Baru yang memudahkan proses pendaftaran siswa baru secara online",
  keywords: "PPDB, pendaftaran siswa baru, sekolah, online, digital",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="font-sans antialiased min-h-screen bg-background">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
