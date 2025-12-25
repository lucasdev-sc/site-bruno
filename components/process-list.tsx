"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/client"
import { Button } from "@/components/ui/button"
import { Trash2, Loader2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface Process {
  id: string
  name: string
  description: string | null
  image_url: string | null
  pdf_url: string
  created_at: string
}

interface ProcessListProps {
  processes: Process[]
}

export function ProcessList({ processes }: ProcessListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const router = useRouter()

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    const supabase = createClient()

    try {
      const { error } = await supabase.from("processes").delete().eq("id", id)

      if (error) throw error

      router.refresh()
    } catch (err) {
      console.error("[v0] Error deleting process:", err)
      alert("Erro ao deletar processo")
    } finally {
      setDeletingId(null)
    }
  }

  if (processes.length === 0) {
    return <p className="text-center text-sm text-slate-600">Nenhum processo cadastrado ainda</p>
  }

  return (
    <div className="space-y-3">
      {processes.map((process) => (
        <div key={process.id} className="flex items-center justify-between rounded-lg border bg-white p-4">
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">{process.name}</h3>
            {process.description && <p className="mt-1 text-sm text-slate-600 line-clamp-1">{process.description}</p>}
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon" disabled={deletingId === process.id}>
                {deletingId === process.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                  Esta ação não pode ser desfeita. O processo será removido permanentemente.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => handleDelete(process.id)} className="bg-red-600 hover:bg-red-700">
                  Deletar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      ))}
    </div>
  )
}
