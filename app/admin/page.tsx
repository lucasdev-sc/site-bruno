
import Link from "next/link"
import { ArrowLeft, LogOut } from "lucide-react"


import { AdminForm } from "@/components/admin-form"
import { ProcessList } from "@/components/process-list"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

import { createClient } from "@/lib/server"

export default async function AdminPage() {
  const supabase = await createClient()

  // 🔹 Busca processos direto do banco
  const { data: processes, error } = await supabase
    .from("processes")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Erro ao buscar processos:", error)
  }
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/processos">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Voltar para Processos
              </Button>
            </Link>

            <form action="/api/auth/logout" method="post">
              <Button variant="outline" className="gap-2 bg-transparent">
                <LogOut className="h-4 w-4" />
                Sair
              </Button>
            </form>
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Painel Administrativo
          </h1>
          
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Adicionar Novo Processo</CardTitle>
              <CardDescription>
                Preencha os dados do processo e faça upload dos arquivos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AdminForm />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Processos Cadastrados</CardTitle>
              <CardDescription>
                Lista de todos os processos no sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProcessList processes={processes || []} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
