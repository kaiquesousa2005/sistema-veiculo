"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { descontarCompra } from "./caixa"

export async function cadastrarVeiculo(formData: FormData) {
  try {
    const tipo = formData.get("tipo") as string
    const placa = (formData.get("placa") as string).toUpperCase().trim()
    const marca = formData.get("marca") as string
    const modelo = formData.get("modelo") as string
    const versao = formData.get("versao") as string
    const ano_fabricacao = Number.parseInt(formData.get("ano_fabricacao") as string)
    const ano_modelo = Number.parseInt(formData.get("ano_modelo") as string)
    const valor_compra = Number.parseFloat(formData.get("valor_compra") as string)

    const veiculoExistente = await sql`
      SELECT id FROM veiculos WHERE placa = ${placa}
    `

    if (veiculoExistente.length > 0) {
      return {
        success: false,
        error: `Placa ${placa} já cadastrada no sistema. Verifique se o veículo já foi registrado.`,
      }
    }

    await sql`
      INSERT INTO veiculos (tipo, placa, marca, modelo, versao, ano_fabricacao, ano_modelo, valor_compra)
      VALUES (${tipo}, ${placa}, ${marca}, ${modelo}, ${versao}, ${ano_fabricacao}, ${ano_modelo}, ${valor_compra})
    `

    await descontarCompra(valor_compra)

    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Erro ao cadastrar veículo:", error)
    return { success: false, error: "Erro ao cadastrar veículo. Verifique os dados e tente novamente." }
  }
}

export async function listarVeiculosAtivos() {
  try {
    const veiculos = await sql`
      SELECT 
        v.*,
        COALESCE(SUM(g.valor), 0) as total_gastos
      FROM veiculos v
      LEFT JOIN gastos g ON g.veiculo_id = v.id
      WHERE v.status = 'ativo'
      GROUP BY v.id
      ORDER BY v.created_at DESC
    `
    return veiculos
  } catch (error) {
    console.error("Erro ao listar veículos:", error)
    return []
  }
}

export async function excluirVeiculo(id: number) {
  try {
    await sql`DELETE FROM veiculos WHERE id = ${id}`
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("Erro ao excluir veículo:", error)
    return { success: false, error: "Erro ao excluir veículo" }
  }
}

export async function obterVeiculo(id: number) {
  try {
    const result = await sql`
      SELECT 
        v.*,
        COALESCE(SUM(g.valor), 0) as total_gastos
      FROM veiculos v
      LEFT JOIN gastos g ON g.veiculo_id = v.id
      WHERE v.id = ${id}
      GROUP BY v.id
    `
    return result[0] || null
  } catch (error) {
    console.error("Erro ao obter veículo:", error)
    return null
  }
}

export async function editarVeiculo(formData: FormData) {
  try {
    const id = Number.parseInt(formData.get("id") as string)
    const tipo = formData.get("tipo") as string
    const placa = (formData.get("placa") as string).toUpperCase().trim()
    const marca = formData.get("marca") as string
    const modelo = formData.get("modelo") as string
    const versao = formData.get("versao") as string
    const ano_fabricacao = Number.parseInt(formData.get("ano_fabricacao") as string)
    const ano_modelo = Number.parseInt(formData.get("ano_modelo") as string)
    const valor_compra = Number.parseFloat(formData.get("valor_compra") as string)

    // Verifica se a placa já existe em outro veículo
    const veiculoExistente = await sql`
      SELECT id FROM veiculos WHERE placa = ${placa} AND id != ${id}
    `

    if (veiculoExistente.length > 0) {
      return {
        success: false,
        error: `Placa ${placa} já cadastrada em outro veículo.`,
      }
    }

    await sql`
      UPDATE veiculos 
      SET tipo = ${tipo}, 
          placa = ${placa}, 
          marca = ${marca}, 
          modelo = ${modelo}, 
          versao = ${versao}, 
          ano_fabricacao = ${ano_fabricacao}, 
          ano_modelo = ${ano_modelo}, 
          valor_compra = ${valor_compra}
      WHERE id = ${id}
    `

    revalidatePath("/")
    revalidatePath("/vendidos")
    return { success: true }
  } catch (error) {
    console.error("Erro ao editar veículo:", error)
    return { success: false, error: "Erro ao editar veículo. Verifique os dados e tente novamente." }
  }
}
