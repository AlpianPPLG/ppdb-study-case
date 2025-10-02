import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, FileText, Calendar, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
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
            <Link href="/login">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Masuk
              </Button>
            </Link>
            <Link href="/registration">
              <Button className="bg-white text-purple-900 hover:bg-white/90">Daftar</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Pendaftaran Siswa Baru
            <span className="block text-purple-200">Lebih Mudah & Digital</span>
          </h2>
          <p className="text-xl text-purple-200 mb-8 text-pretty">
            Platform digital yang memudahkan proses pendaftaran siswa baru secara online. Daftar kapan saja, di mana
            saja dengan mudah dan aman.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/registration">
              <Button size="lg" className="bg-white text-purple-900 hover:bg-white/90">
                Mulai Pendaftaran
              </Button>
            </Link>
            <Link href="/announcement">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                Cek Pengumuman
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">Mengapa Pilih PPDB Online?</h3>
          <p className="text-purple-200 text-lg">Kemudahan dan transparansi dalam setiap langkah</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader className="text-center">
              <div className="mx-auto bg-white/20 rounded-full p-3 w-fit mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <CardTitle>Formulir Digital</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-purple-200 text-center">
                Isi formulir pendaftaran secara online dengan mudah dan terstruktur
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader className="text-center">
              <div className="mx-auto bg-white/20 rounded-full p-3 w-fit mb-4">
                <Users className="h-6 w-6" />
              </div>
              <CardTitle>Upload Dokumen</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-purple-200 text-center">
                Unggah dokumen persyaratan dengan format yang fleksibel
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader className="text-center">
              <div className="mx-auto bg-white/20 rounded-full p-3 w-fit mb-4">
                <Calendar className="h-6 w-6" />
              </div>
              <CardTitle>Tracking Status</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-purple-200 text-center">
                Pantau status pendaftaran Anda secara real-time
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader className="text-center">
              <div className="mx-auto bg-white/20 rounded-full p-3 w-fit mb-4">
                <CheckCircle className="h-6 w-6" />
              </div>
              <CardTitle>Pengumuman Online</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-purple-200 text-center">
                Cek hasil seleksi langsung melalui platform online
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
          <CardContent className="py-12">
            <h3 className="text-3xl font-bold text-white mb-4">Siap Memulai Pendaftaran?</h3>
            <p className="text-purple-200 mb-8 text-lg">
              Bergabunglah dengan ribuan siswa yang telah mempercayai sistem PPDB Online kami
            </p>
            <Link href="/register">
              <Button size="lg" className="bg-white text-purple-900 hover:bg-white/90">
                Daftar Sekarang
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-sm border-t border-white/20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-purple-200">
            <p>&copy; 2025 PPDB Online - SMK Negeri 1 Contoh. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
