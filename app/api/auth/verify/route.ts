import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { cookies } from "next/headers"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const cookieStore = await cookies()
    const sessionId = cookieStore.get("admin-session")?.value

    if (!sessionId) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    // Verifica se o admin existe
    const result = await sql`
      SELECT id, email FROM admins WHERE id = ${Number.parseInt(sessionId)}
    `

    if (result.length === 0) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    return NextResponse.json({
      authenticated: true,
      admin: { id: result[0].id, email: result[0].email },
    })
  } catch (error) {
    console.error("[v0] Erro ao verificar sessão:", error)
    return NextResponse.json({ authenticated: false }, { status: 500 })
  }
}
