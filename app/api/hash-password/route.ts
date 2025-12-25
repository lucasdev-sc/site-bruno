import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const password = searchParams.get("password")

  if (!password) {
    return NextResponse.json(
      { error: "Senha não fornecida. Use: /api/hash-password?password=suasenha" },
      { status: 400 },
    )
  }

  const hash = await bcrypt.hash(password, 10)

  return NextResponse.json({
    password,
    hash,
    instructions:
      "Copie o 'hash' e use no INSERT INTO admins (email, password_hash) VALUES ('seu@email.com', 'HASH_AQUI');",
  })
}
