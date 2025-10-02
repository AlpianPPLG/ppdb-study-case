"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Settings, School, Clock, FileText } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface AdminSettings {
  school_name: string
  school_address: string
  school_phone: string
  school_email: string
  registration_start: string
  registration_end: string
  announcement_date: string
  max_applicants: string
  registration_fee: string
  registration_open: string
  welcome_message: string
  requirements_text: string
}

export default function SettingsForm() {
  const [settings, setSettings] = useState<AdminSettings>({
    school_name: "",
    school_address: "",
    school_phone: "",
    school_email: "",
    registration_start: "",
    registration_end: "",
    announcement_date: "",
    max_applicants: "",
    registration_fee: "",
    registration_open: "true",
    welcome_message: "",
    requirements_text: "",
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/admin/settings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setSettings({ ...settings, ...data.settings })
      }
    } catch (error) {
      console.error("Fetch settings error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ settings }),
      })

      if (response.ok) {
        toast("Settings updated successfully")
      } else {
        throw new Error("Failed to update settings")
      }
    } catch (error) {
      toast("Failed to update settings")
    } finally {
      setSaving(false)
    }
  }

  const handleDateSelect = (field: string, date: Date | undefined) => {
    if (date) {
      setSettings({
        ...settings,
        [field]: format(date, "yyyy-MM-dd"),
      })
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading settings...</div>
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="general">Umum</TabsTrigger>
          <TabsTrigger value="registration">Pendaftaran</TabsTrigger>
          <TabsTrigger value="content">Konten</TabsTrigger>
          <TabsTrigger value="advanced">Lanjutan</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <School className="h-5 w-5" />
                Informasi Sekolah
              </CardTitle>
              <CardDescription>Pengaturan informasi dasar sekolah</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="school_name">Nama Sekolah</Label>
                  <Input
                    id="school_name"
                    value={settings.school_name}
                    onChange={(e) => setSettings({ ...settings, school_name: e.target.value })}
                    placeholder="Masukkan nama sekolah"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="school_email">Email Sekolah</Label>
                  <Input
                    id="school_email"
                    type="email"
                    value={settings.school_email}
                    onChange={(e) => setSettings({ ...settings, school_email: e.target.value })}
                    placeholder="email@sekolah.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="school_address">Alamat Sekolah</Label>
                <Textarea
                  id="school_address"
                  value={settings.school_address}
                  onChange={(e) => setSettings({ ...settings, school_address: e.target.value })}
                  placeholder="Masukkan alamat lengkap sekolah"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="school_phone">Nomor Telepon</Label>
                <Input
                  id="school_phone"
                  value={settings.school_phone}
                  onChange={(e) => setSettings({ ...settings, school_phone: e.target.value })}
                  placeholder="(021) 1234567"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="registration">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Pengaturan Pendaftaran
              </CardTitle>
              <CardDescription>Konfigurasi periode dan batasan pendaftaran</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Status Pendaftaran</Label>
                  <div className="text-sm text-muted-foreground">Aktifkan atau nonaktifkan pendaftaran</div>
                </div>
                <Switch
                  checked={settings.registration_open === "true"}
                  onCheckedChange={(checked) => setSettings({ ...settings, registration_open: checked.toString() })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Tanggal Mulai Pendaftaran</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !settings.registration_start && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {settings.registration_start
                          ? format(new Date(settings.registration_start), "PPP", { locale: id })
                          : "Pilih tanggal"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={settings.registration_start ? new Date(settings.registration_start) : undefined}
                        onSelect={(date) => handleDateSelect("registration_start", date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Tanggal Berakhir Pendaftaran</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !settings.registration_end && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {settings.registration_end
                          ? format(new Date(settings.registration_end), "PPP", { locale: id })
                          : "Pilih tanggal"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={settings.registration_end ? new Date(settings.registration_end) : undefined}
                        onSelect={(date) => handleDateSelect("registration_end", date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Tanggal Pengumuman</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !settings.announcement_date && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {settings.announcement_date
                          ? format(new Date(settings.announcement_date), "PPP", { locale: id })
                          : "Pilih tanggal"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={settings.announcement_date ? new Date(settings.announcement_date) : undefined}
                        onSelect={(date) => handleDateSelect("announcement_date", date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="max_applicants">Maksimal Pendaftar</Label>
                  <Input
                    id="max_applicants"
                    type="number"
                    value={settings.max_applicants}
                    onChange={(e) => setSettings({ ...settings, max_applicants: e.target.value })}
                    placeholder="500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="registration_fee">Biaya Pendaftaran (Rp)</Label>
                  <Input
                    id="registration_fee"
                    type="number"
                    value={settings.registration_fee}
                    onChange={(e) => setSettings({ ...settings, registration_fee: e.target.value })}
                    placeholder="100000"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Konten Website
              </CardTitle>
              <CardDescription>Kelola pesan dan konten yang ditampilkan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="welcome_message">Pesan Selamat Datang</Label>
                <Textarea
                  id="welcome_message"
                  value={settings.welcome_message}
                  onChange={(e) => setSettings({ ...settings, welcome_message: e.target.value })}
                  placeholder="Selamat datang di sistem PPDB online..."
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requirements_text">Persyaratan Pendaftaran</Label>
                <Textarea
                  id="requirements_text"
                  value={settings.requirements_text}
                  onChange={(e) => setSettings({ ...settings, requirements_text: e.target.value })}
                  placeholder="Daftar persyaratan yang harus dipenuhi calon siswa..."
                  rows={6}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Pengaturan Lanjutan
              </CardTitle>
              <CardDescription>Konfigurasi sistem dan fitur lanjutan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">
                Pengaturan lanjutan akan ditambahkan di versi mendatang.
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "Menyimpan..." : "Simpan Pengaturan"}
        </Button>
      </div>
    </div>
  )
}
