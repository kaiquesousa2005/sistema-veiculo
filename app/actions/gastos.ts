"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function adicionarGasto(formData: FormData) {
  try {
    const veiculo_id = Number.parseInt(formData.get("veiculo_id") as string)
    const categoria_id = Number.parseInt(formData.get("categoria_id") as string)
    const descricao = formData.get("descricao") as string
    const valor = Number.parseFloat(formData.get("valor") as string)
    const data_gasto = formData.get("data_gasto") as string

    console.log("[v0] Data recebida do formulário:", data_gasto)
    console.log("[v0] Tipo da data:", typeof data_gasto)
    console.log("[v0] Dados completos:", { veiculo_id, categoria_id, descricao, valor, data_gasto })

    await sql`
      INSERT INTO gastos (veiculo_id, categoria_id, descricao, valor, data_gasto)
      VALUES (${veiculo_id}, ${categoria_id}, ${descricao}, ${valor}, ${data_gasto}::date)
    `

    console.log("[v0] Gasto inserido com sucesso")

    revalidatePath(`/veiculos/${veiculo_id}/gastos`)
    return { success: true }
  } catch (error) {
    console.error("[v0] Erro ao adicionar gasto:", error)
    return { success: false, error: "Erro ao adicionar gasto" }
  }
}

export async function listarGastosVeiculo(veiculoId: number) {
  try {
    const gastos = await sql`
      SELECT 
        g.*,
        c.nome as categoria_nome,
        c.cor as categoria_cor
      FROM gastos g
      JOIN categorias_gastos c ON c.id = g.categoria_id
      WHERE g.veiculo_id = ${veiculoId}
      ORDER BY g.data_gasto DESC, g.created_at DESC
    `
    return gastos
  } catch (error) {
    console.error("Erro ao listar gastos:", error)
    return []
  }
}

export async function listarCategorias() {
  try {
    const categorias = await sql`
      SELECT * FROM categorias_gastos ORDER BY nome
    `
    return categorias
  } catch (error) {
    console.error("Erro ao listar categorias:", error)
    return []
  }
}

export async function excluirGasto(id: number, veiculoId: number) {
  try {
    await sql`DELETE FROM gastos WHERE id = ${id}`
    revalidatePath(`/veiculos/${veiculoId}/gastos`)
    return { success: true }
  } catch (error) {
    console.error("Erro ao excluir gasto:", error)
    return { success: false, error: "Erro ao excluir gasto" }
  }
}

export async function obterVeiculo(id: number) {
  try {
    const result = await sql`
      SELECT * FROM veiculos WHERE id = ${id}
    `
    return result[0] || null
  } catch (error) {
    console.error("Erro ao obter veículo:", error)
    return null
  }
}
