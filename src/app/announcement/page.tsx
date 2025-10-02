import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Calendar, FileText, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function AnnouncementPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <GraduationCap className="h-8 w-8 text-white" />
            <div>
              <h1 className="text-xl font-bold text-white">PPDB Online</h1>
              <p className="text-sm text-purple-200">SMK Negeri 1 Contoh</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Beranda
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Pengumuman PPDB
            </h2>
            <p className="text-xl text-purple-200 mb-8">
              Cek hasil seleksi penerimaan siswa baru tahun akademik ini
            </p>
          </div>

          {/* Announcement Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader className="text-center">
                <div className="mx-auto bg-white/20 rounded-full p-3 w-fit mb-4">
                  <Calendar className="h-6 w-6" />
                </div>
                <CardTitle>Tahap 1 - Seleksi Administrasi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-purple-200 text-center mb-4">
                  Pengumuman hasil seleksi administrasi akan diumumkan pada tanggal 15 Juli 2025
                </CardDescription>
                <div className="text-center">
                  <div className="text-sm text-purple-300 mb-2">Status: Belum diumumkan</div>
                  <Button disabled className="bg-purple-800 text-purple-300">
                    Lihat Hasil
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader className="text-center">
                <div className="mx-auto bg-white/20 rounded-full p-3 w-fit mb-4">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <CardTitle>Tahap 2 - Seleksi Akademik</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-purple-200 text-center mb-4">
                  Pengumuman hasil seleksi akademik akan diumumkan pada tanggal 25 Juli 2025
                </CardDescription>
                <div className="text-center">
                  <div className="text-sm text-purple-300 mb-2">Status: Belum diumumkan</div>
                  <Button disabled className="bg-purple-800 text-purple-300">
                    Lihat Hasil
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Information Section */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center mb-8">
            <CardContent className="py-8">
              <h3 className="text-2xl font-bold text-white mb-4">Cara Mengecek Pengumuman</h3>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-2 mt-1">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">1. Siapkan No. Pendaftaran</h4>
                    <p className="text-sm text-purple-200">Pastikan Anda memiliki nomor pendaftaran yang diberikan saat registrasi</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-2 mt-1">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">2. Klik Tombol Lihat Hasil</h4>
                    <p className="text-sm text-purple-200">Klik tombol "Lihat Hasil" pada tahap yang ingin dicek</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-white/20 rounded-full p-2 mt-1">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">3. Lihat Status Anda</h4>
                    <p className="text-sm text-purple-200">Cek status kelulusan dan informasi selanjutnya</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Back to Home */}
          <div className="text-center">
            <Link href="/registration">
              <Button size="lg" className="bg-white text-purple-900 hover:bg-white/90">
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-sm border-t border-white/20 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-purple-200">
            <p>&copy; 2025 PPDB Online - SMK Negeri 1 Contoh. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
