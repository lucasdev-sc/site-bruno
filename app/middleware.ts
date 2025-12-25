import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { neon } from "@neondatabase/serverless"

export async function middleware(request: NextRequest) {
  const sessionId = request.cookies.get("admin-session")?.value

  // Se não tem cookie → login
  if (!sessionId) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // Validação no banco
  try {
    const sql = neon(process.env.DATABASE_URL!)

    const admin = await sql`
      SELECT id FROM admins WHERE id = ${Number(sessionId)}
    `

    if (admin.length === 0) {
      const response = NextResponse.redirect(
        new URL("/auth/login", request.url)
      )

      // Remove cookie inválido
      response.cookies.delete("admin-session")
      return response
    }

    return NextResponse.next()
  } catch (error) {
    console.error("Middleware auth error:", error)
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }
}

export const config = {
  matcher: ["/admin/:path*"],
}
