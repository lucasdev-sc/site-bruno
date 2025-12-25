import { NextResponse } from "next/server"

export async function POST() {
  const response = NextResponse.json({ success: true })

  // Remove cookie de sessão
  response.cookies.delete("admin-session")

  return response
}
