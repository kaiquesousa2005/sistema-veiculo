"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function criarNotificacao(tipo: string, mensagem: string, veiculoId?: number) {
  try {
    await sql`
      INSERT INTO notificacoes (tipo, mensagem, veiculo_id)
      VALUES (${tipo}, ${mensagem}, ${veiculoId || null})
    `
    revalidatePath("/vendidos")
  } catch (error) {
    console.error("Erro ao criar notificação:", error)
  }
}

export async function listarNotificacoes() {
  try {
    const notificacoes = await sql`
      SELECT 
        n.*,
        v.marca,
        v.modelo,
        v.placa
      FROM notificacoes n
      LEFT JOIN veiculos v ON v.id = n.veiculo_id
      ORDER BY n.created_at DESC
      LIMIT 50
    `
    return notificacoes
  } catch (error) {
    console.error("Erro ao listar notificações:", error)
    return []
  }
}

export async function marcarNotificacaoLida(notificacaoId: number) {
  try {
    await sql`
      UPDATE notificacoes 
      SET lida = TRUE
      WHERE id = ${notificacaoId}
    `
    revalidatePath("/vendidos")
    return { success: true }
  } catch (error) {
    console.error("Erro ao marcar notificação como lida:", error)
    return { success: false }
  }
}

export async function limparNotificacoesLidas() {
  try {
    await sql`DELETE FROM notificacoes WHERE lida = TRUE`
    revalidatePath("/vendidos")
    return { success: true }
  } catch (error) {
    console.error("Erro ao limpar notificações:", error)
    return { success: false }
  }
}
