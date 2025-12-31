"use server"

import { neon } from "@neondatabase/serverless"
import bcrypt from "bcryptjs"

export async function GET() {
  try {
    const sql = neon(process.env.DATABASE_URL!)

    // Email e senha do admin
    const email = "kaique.freire@hotmail.com"
    const senha = "Kaka1020*"

    // Gerar hash da senha
    const senhaHash = await bcrypt.hash(senha, 12)

    console.log("[v0] Hash gerado:", senhaHash)

    // Atualizar ou inserir usuário
    await sql`
      INSERT INTO usuarios (email, senha_hash)
      VALUES (${email}, ${senhaHash})
      ON CONFLICT (email) 
      DO UPDATE SET senha_hash = ${senhaHash}
    `

    return Response.json({
      success: true,
      message: "Usuário admin configurado com sucesso!",
      hash: senhaHash,
    })
  } catch (error) {
    console.error("[v0] Erro ao configurar admin:", error)
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 },
    )
  }
}
