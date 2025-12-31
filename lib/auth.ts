import { cookies } from "next/headers"
import { neon } from "@neondatabase/serverless"
import * as bcrypt from "bcryptjs"

const sql = neon(process.env.DATABASE_URL!)

export interface Usuario {
  id: number
  email: string
  nome: string | null
}

// Verificar se o usuário está autenticado
export async function verificarAutenticacao(): Promise<Usuario | null> {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get("session_token")

  if (!sessionToken) {
    return null
  }

  try {
    // Buscar usuário pela sessão (token é o email hasheado para simplificar)
    const userId = Number.parseInt(sessionToken.value)
    const resultado = await sql`
      SELECT id, email, nome 
      FROM usuarios 
      WHERE id = ${userId}
      LIMIT 1
    `

    if (resultado.length === 0) {
      return null
    }

    return {
      id: resultado[0].id,
      email: resultado[0].email,
      nome: resultado[0].nome,
    }
  } catch (error) {
    return null
  }
}

// Fazer login
export async function fazerLogin(email: string, senha: string): Promise<{ sucesso: boolean; erro?: string }> {
  try {
    console.log("[v0] Tentando login com email:", email)

    const resultado = await sql`
      SELECT id, email, senha_hash, nome 
      FROM usuarios 
      WHERE email = ${email}
      LIMIT 1
    `

    console.log("[v0] Usuário encontrado no banco:", resultado.length > 0)

    if (resultado.length === 0) {
      console.log("[v0] Nenhum usuário encontrado com esse email")
      return { sucesso: false, erro: "Email ou senha incorretos" }
    }

    const usuario = resultado[0]
    console.log("[v0] Hash armazenado no banco:", usuario.senha_hash)
    console.log("[v0] Senha recebida:", senha)

    // Verificar senha com bcrypt
    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash)
    console.log("[v0] Senha válida:", senhaValida)

    if (!senhaValida) {
      console.log("[v0] Senha incorreta")
      return { sucesso: false, erro: "Email ou senha incorretos" }
    }

    // Criar sessão com cookie HTTP-only
    const cookieStore = await cookies()
    cookieStore.set("session_token", usuario.id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: "/",
    })

    console.log("[v0] Login realizado com sucesso")
    return { sucesso: true }
  } catch (error) {
    console.error("[v0] Erro no login:", error)
    return { sucesso: false, erro: "Erro ao fazer login" }
  }
}

// Fazer logout
export async function fazerLogout() {
  const cookieStore = await cookies()
  cookieStore.delete("session_token")
}
