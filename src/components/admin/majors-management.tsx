"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, GraduationCap } from "lucide-react"
import { toast } from "sonner"

interface Major {
  id: number
  name: string
  description: string
  capacity: number
  requirements: string
  created_at: string
}

export default function MajorsManagement() {
  const [majors, setMajors] = useState<Major[]>([])
  const [loading, setLoading] = useState(true)
  const [editingMajor, setEditingMajor] = useState<Major | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    capacity: "",
    requirements: "",
  })

  useEffect(() => {
    fetchMajors()
  }, [])

  const fetchMajors = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/majors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setMajors(data.majors)
      }
    } catch (error) {
      console.error("Fetch majors error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem("token")
      const url = editingMajor ? `/api/majors/${editingMajor.id}` : "/api/majors"
      const method = editingMajor ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          capacity: Number.parseInt(formData.capacity),
        }),
      })

      if (response.ok) {
        toast.success(`Major ${editingMajor ? "updated" : "created"} successfully`)
        fetchMajors()
        setIsDialogOpen(false)
        resetForm()
      } else {
        throw new Error("Failed to save major")
      }
    } catch (error) {
      toast.error("Failed to save major", {
        action: {
          label: "Dismiss",
          onClick: () => toast.dismiss(),
        },
      })
    }
  }

  const handleEdit = (major: Major) => {
    setEditingMajor(major)
    setFormData({
      name: major.name,
      description: major.description,
      capacity: major.capacity.toString(),
      requirements: major.requirements,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this major?")) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/majors/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        toast.success("Major deleted successfully")
        fetchMajors()
      } else {
        throw new Error("Failed to delete major")
      }
    } catch (error) {
      toast.error("Failed to delete major", {
        action: {
          label: "Dismiss",
          onClick: () => toast.dismiss(),
        },
      })
    }
  }

  const resetForm = () => {
    setEditingMajor(null)
    setFormData({
      name: "",
      description: "",
      capacity: "",
      requirements: "",
    })
  }

  if (loading) {
    return <div className="text-center py-8">Loading majors...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Kelola Jurusan</h2>
          <p className="text-muted-foreground">Tambah, edit, dan kelola jurusan yang tersedia</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Tambah Jurusan
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingMajor ? "Edit Jurusan" : "Tambah Jurusan Baru"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Jurusan</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Teknik Informatika"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Deskripsi jurusan..."
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Kapasitas</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  placeholder="30"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requirements">Persyaratan</Label>
                <Textarea
                  id="requirements"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="Persyaratan khusus untuk jurusan ini..."
                />
              </div>
              <Button type="submit" className="w-full">
                {editingMajor ? "Update Jurusan" : "Tambah Jurusan"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {majors.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Belum ada jurusan yang ditambahkan</p>
            </CardContent>
          </Card>
        ) : (
          majors.map((major) => (
            <Card key={major.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5" />
                      {major.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{major.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(major)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDelete(major.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary">Kapasitas: {major.capacity} siswa</Badge>
                  <span className="text-sm text-muted-foreground">
                    Dibuat: {new Date(major.created_at).toLocaleDateString("id-ID")}
                  </span>
                </div>
                {major.requirements && (
                  <div className="mt-3">
                    <p className="text-sm font-medium">Persyaratan:</p>
                    <p className="text-sm text-muted-foreground">{major.requirements}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
