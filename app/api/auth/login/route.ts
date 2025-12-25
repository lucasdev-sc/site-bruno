import { NextResponse } from "next/server"
import { createClient } from "@/lib/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    const supabase = await createClient()

    // 1️⃣ Login via Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Email ou senha inválidos" },
        { status: 401 }
      )
    }

    const user = data.user

    // 2️⃣ Verifica se é admin
    const { data: admin, error: adminError } = await supabase
      .from("admins")
      .select("id, email")
      .eq("user_id", user.id)
      .single()

    if (adminError || !admin) {
      return NextResponse.json(
        { error: "Usuário sem permissão de acesso" },
        { status: 403 }
      )
    }

    // 3️⃣ Cria response e SETA O COOKIE
    const response = NextResponse.json({
      success: true,
      admin: {
        id: admin.id,
        email: admin.email,
      },
    })

    response.cookies.set("admin-session", String(admin.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    })

    return response
  } catch (error) {
    console.error("Erro no login:", error)
    return NextResponse.json(
      { error: "Erro ao processar login" },
      { status: 500 }
    )
  }
}
