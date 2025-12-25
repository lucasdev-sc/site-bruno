import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl md:text-7xl">Chandyles Bruno</h1>
        <p className="max-w-md text-lg text-slate-600">
          Acesse a lista de processos e documentos disponíveis para download
        </p>
        <Link href="/processos">
          <Button size="lg" className="gap-2">
            Ver Processos
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </main>
  )
}
