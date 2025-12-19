"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function obterSaldoCaixa() {
  try {
    const result = await sql`SELECT saldo FROM caixa ORDER BY id LIMIT 1`
    return result[0]?.saldo || 0
  } catch (error) {
    console.error("Erro ao obter saldo do caixa:", error)
    return 0
  }
}

export async function atualizarSaldoCaixa(formData: FormData) {
  try {
    const novoSaldo = Number.parseFloat(formData.get("saldo") as string)

    await sql`
      UPDATE caixa 
      SET saldo = ${novoSaldo},
          ultima_atualizacao = CURRENT_TIMESTAMP
      WHERE id = (SELECT id FROM caixa ORDER BY id LIMIT 1)
    `

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Erro ao atualizar saldo do caixa:", error)
    return { success: false, error: "Erro ao atualizar saldo" }
  }
}

export async function descontarCompra(valorCompra: number) {
  try {
    await sql`
      UPDATE caixa 
      SET saldo = saldo - ${valorCompra},
          ultima_atualizacao = CURRENT_TIMESTAMP
      WHERE id = (SELECT id FROM caixa ORDER BY id LIMIT 1)
    `
    revalidatePath("/")
  } catch (error) {
    console.error("Erro ao descontar compra do caixa:", error)
  }
}

export async function adicionarVenda(valorVenda: number) {
  try {
    await sql`
      UPDATE caixa 
      SET saldo = saldo + ${valorVenda},
          ultima_atualizacao = CURRENT_TIMESTAMP
      WHERE id = (SELECT id FROM caixa ORDER BY id LIMIT 1)
    `
    revalidatePath("/")
  } catch (error) {
    console.error("Erro ao adicionar venda ao caixa:", error)
  }
}
