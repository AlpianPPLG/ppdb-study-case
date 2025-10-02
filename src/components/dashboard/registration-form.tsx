"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, CheckCircle, User, Users, GraduationCap } from "lucide-react"

interface Major {
  id: number
  name: string
  description: string
  quota: number
}

interface RegistrationData {
  full_name: string
  nisn: string
  birth_place: string
  birth_date: string
  gender: string
  address: string
  phone_number: string
  previous_school: string
  average_score: string
  parent_name: string
  parent_phone: string
  parent_occupation: string
  major_choices: { major_id: number; priority: number }[]
}

export function RegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [majors, setMajors] = useState<Major[]>([])
  const { token } = useAuth()

  const [formData, setFormData] = useState<RegistrationData>({
    full_name: "",
    nisn: "",
    birth_place: "",
    birth_date: "",
    gender: "",
    address: "",
    phone_number: "",
    previous_school: "",
    average_score: "",
    parent_name: "",
    parent_phone: "",
    parent_occupation: "",
    major_choices: [],
  })

  useEffect(() => {
    fetchMajors()
  }, [])

  const fetchMajors = async () => {
    try {
      const response = await fetch("/api/majors")
      const data = await response.json()
      if (data.success) {
        setMajors(data.majors)
      }
    } catch (error) {
      console.error("Error fetching majors:", error)
    }
  }

  const handleInputChange = (field: keyof RegistrationData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleMajorChoice = (majorId: number, priority: number) => {
    setFormData((prev) => {
      const newChoices = prev.major_choices.filter((choice) => choice.priority !== priority)
      if (majorId > 0) {
        newChoices.push({ major_id: majorId, priority })
      }
      return { ...prev, major_choices: newChoices.sort((a, b) => a.priority - b.priority) }
    })
  }

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.full_name && formData.nisn && formData.birth_place && formData.birth_date && formData.gender)
      case 2:
        return !!(formData.address && formData.phone_number && formData.previous_school && formData.average_score)
      case 3:
        return !!(formData.parent_name && formData.parent_phone)
      case 4:
        return formData.major_choices.length > 0
      default:
        return true
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4))
      setError("")
    } else {
      setError("Mohon lengkapi semua field yang wajib diisi")
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
    setError("")
  }

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      setError("Mohon lengkapi semua data yang diperlukan")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/applicants", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        setSuccess("Data pendaftaran berhasil disimpan!")
        // Redirect to dashboard after success
        setTimeout(() => {
          window.location.href = "/dashboard"
        }, 2000)
      } else {
        setError(data.message || "Gagal menyimpan data")
      }
    } catch (error) {
      console.error("Submit error:", error)
      setError("Terjadi kesalahan sistem")
    } finally {
      setLoading(false)
    }
  }

  const progress = (currentStep / 4) * 100

  if (success) {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="pt-6 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Pendaftaran Berhasil!</h3>
          <p className="text-muted-foreground">{success}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Formulir Pendaftaran PPDB</CardTitle>
          <CardDescription>Langkah {currentStep} dari 4 - Lengkapi data dengan benar</CardDescription>
          <Progress value={progress} className="w-full" />
        </CardHeader>
      </Card>

      {/* Form */}
      <Card>
        <CardContent className="pt-6">
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Tabs value={currentStep.toString()} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="1" disabled={currentStep < 1}>
                <User className="h-4 w-4 mr-2" />
                Data Diri
              </TabsTrigger>
              <TabsTrigger value="2" disabled={currentStep < 2}>
                <GraduationCap className="h-4 w-4 mr-2" />
                Pendidikan
              </TabsTrigger>
              <TabsTrigger value="3" disabled={currentStep < 3}>
                <Users className="h-4 w-4 mr-2" />
                Orang Tua
              </TabsTrigger>
              <TabsTrigger value="4" disabled={currentStep < 4}>
                Pilihan Jurusan
              </TabsTrigger>
            </TabsList>

            {/* Step 1: Personal Data */}
            <TabsContent value="1" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Nama Lengkap *</Label>
                  <Input
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) => handleInputChange("full_name", e.target.value)}
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nisn">NISN *</Label>
                  <Input
                    id="nisn"
                    value={formData.nisn}
                    onChange={(e) => handleInputChange("nisn", e.target.value)}
                    placeholder="Nomor Induk Siswa Nasional"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birth_place">Tempat Lahir *</Label>
                  <Input
                    id="birth_place"
                    value={formData.birth_place}
                    onChange={(e) => handleInputChange("birth_place", e.target.value)}
                    placeholder="Kota tempat lahir"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="birth_date">Tanggal Lahir *</Label>
                  <Input
                    id="birth_date"
                    type="date"
                    value={formData.birth_date}
                    onChange={(e) => handleInputChange("birth_date", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Jenis Kelamin *</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jenis kelamin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LAKI_LAKI">Laki-laki</SelectItem>
                      <SelectItem value="PEREMPUAN">Perempuan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone_number">Nomor HP</Label>
                  <Input
                    id="phone_number"
                    value={formData.phone_number}
                    onChange={(e) => handleInputChange("phone_number", e.target.value)}
                    placeholder="08xxxxxxxxxx"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Alamat Lengkap</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Alamat lengkap tempat tinggal"
                  rows={3}
                />
              </div>
            </TabsContent>

            {/* Step 2: Education */}
            <TabsContent value="2" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="previous_school">Asal Sekolah *</Label>
                  <Input
                    id="previous_school"
                    value={formData.previous_school}
                    onChange={(e) => handleInputChange("previous_school", e.target.value)}
                    placeholder="Nama sekolah asal"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="average_score">Nilai Rata-rata Rapor *</Label>
                  <Input
                    id="average_score"
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={formData.average_score}
                    onChange={(e) => handleInputChange("average_score", e.target.value)}
                    placeholder="Contoh: 8.5"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Step 3: Parent Data */}
            <TabsContent value="3" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="parent_name">Nama Orang Tua/Wali *</Label>
                  <Input
                    id="parent_name"
                    value={formData.parent_name}
                    onChange={(e) => handleInputChange("parent_name", e.target.value)}
                    placeholder="Nama lengkap orang tua/wali"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parent_phone">Nomor HP Orang Tua/Wali *</Label>
                  <Input
                    id="parent_phone"
                    value={formData.parent_phone}
                    onChange={(e) => handleInputChange("parent_phone", e.target.value)}
                    placeholder="08xxxxxxxxxx"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="parent_occupation">Pekerjaan Orang Tua/Wali</Label>
                  <Input
                    id="parent_occupation"
                    value={formData.parent_occupation}
                    onChange={(e) => handleInputChange("parent_occupation", e.target.value)}
                    placeholder="Pekerjaan orang tua/wali"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Step 4: Major Choices */}
            <TabsContent value="4" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Pilihan Jurusan</h3>
                  <p className="text-muted-foreground mb-4">Pilih maksimal 3 jurusan sesuai urutan prioritas Anda</p>
                </div>

                {[1, 2, 3].map((priority) => (
                  <div key={priority} className="space-y-2">
                    <Label>Pilihan {priority}</Label>
                    <Select
                      value={
                        formData.major_choices.find((choice) => choice.priority === priority)?.major_id.toString() || ""
                      }
                      onValueChange={(value) => handleMajorChoice(Number.parseInt(value) || 0, priority)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={`Pilih jurusan ${priority}`} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">-- Tidak dipilih --</SelectItem>
                        {majors.map((major) => (
                          <SelectItem key={major.id} value={major.id.toString()}>
                            {major.name} (Kuota: {major.quota})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
              Sebelumnya
            </Button>

            {currentStep < 4 ? (
              <Button onClick={nextStep}>Selanjutnya</Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  "Simpan Pendaftaran"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
