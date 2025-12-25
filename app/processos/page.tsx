import { createClient } from "@/lib/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Settings } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface Process {
  id: string
  name: string
  description: string | null
  image_url: string | null
  pdf_url: string
  created_at: string
}

export default async function ProcessosPage() {
  const supabase = await createClient()

  const { data: processes, error } = await supabase
    .from("processes")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching processes:", error)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Lista de Processos</h1>
            <p className="mt-2 text-slate-600">Documentos disponíveis para download</p>
          </div>
          <Link href="/admin">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Settings className="h-4 w-4" />
              Admin
            </Button>
          </Link>
        </div>

        {!processes || processes.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="mb-4 h-12 w-12 text-slate-400" />
              <p className="text-lg text-slate-600">Nenhum processo cadastrado ainda</p>
              <Link href="/admin" className="mt-4">
                <Button>Adicionar Processo</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processes.map((process: Process) => (
              <Card key={process.id} className="overflow-hidden">
                {process.image_url && (
                  <div className="relative h-48 w-full bg-slate-200">
                    <Image
                      src={process.image_url || "/placeholder.svg"}
                      alt={process.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="line-clamp-2">{process.name}</CardTitle>
                  {process.description && (
                    <CardDescription className="line-clamp-3">{process.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <a href={process.pdf_url} download target="_blank" rel="noopener noreferrer">
                    <Button className="w-full gap-2">
                      <Download className="h-4 w-4" />
                      Baixar PDF
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
