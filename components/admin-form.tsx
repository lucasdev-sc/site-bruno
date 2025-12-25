"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, FileImage, FileText } from "lucide-react"

export function AdminForm() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      throw new Error("Falha no upload do arquivo")
    }

    const data = await response.json()
    return data.url
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    if (!pdfFile) {
      setError("O arquivo PDF é obrigatório")
      setIsLoading(false)
      return
    }

    const supabase = createClient()

    try {
      let imageUrl: string | null = null
      if (imageFile) {
        imageUrl = await uploadFile(imageFile)
      }

      const pdfUrl = await uploadFile(pdfFile)

      const { error: insertError } = await supabase.from("processes").insert({
        name,
        description: description || null,
        image_url: imageUrl,
        pdf_url: pdfUrl,
      })

      if (insertError) throw insertError

      // Reset form
      setName("")
      setDescription("")
      setImageFile(null)
      setPdfFile(null)

      // Refresh the page to show new process
      router.refresh()
    } catch (err) {
      console.error("[v0] Error adding process:", err)
      setError(err instanceof Error ? err.message : "Erro ao adicionar processo")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome do Processo *</Label>
        <Input
          id="name"
          placeholder="Ex: Processo 001 - Documentação"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          placeholder="Descrição breve do processo..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="imageFile">Imagem (opcional)</Label>
        <div className="flex items-center gap-2">
          <Input
            id="imageFile"
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="flex-1"
          />
          {imageFile && (
            <div className="flex items-center gap-1 text-sm text-green-600">
              <FileImage className="h-4 w-4" />
              {imageFile.name}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="pdfFile">Arquivo PDF *</Label>
        <div className="flex items-center gap-2">
          <Input
            id="pdfFile"
            type="file"
            accept="application/pdf"
            onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
            required
            className="flex-1"
          />
          {pdfFile && (
            <div className="flex items-center gap-1 text-sm text-green-600">
              <FileText className="h-4 w-4" />
              {pdfFile.name}
            </div>
          )}
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isLoading ? "Enviando..." : "Adicionar Processo"}
      </Button>
    </form>
  )
}
