import { RegisterForm } from "@/components/auth/register-form"
import { GraduationCap } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">PPDB Online</h1>
          <p className="text-purple-200">Sistem Pendaftaran Siswa Baru</p>
        </div>

        {/* Register Form */}
        <RegisterForm />
      </div>
    </div>
  )
}
