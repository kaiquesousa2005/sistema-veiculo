"use server"

import { sql } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { adicionarVenda, descontarCompra } from "./caixa"

export async function venderVeiculo(formData: FormData) {
  try {
    const veiculo_id = Number.parseInt(formData.get("veiculo_id") as string)
    const valor_venda = Number.parseFloat(formData.get("valor_venda") as string)
    const tem_entrada = formData.get("tem_entrada") === "true"
    const entrada_tipo = formData.get("entrada_tipo") as string
    const entrada_placa = formData.get("entrada_placa") as string
    const entrada_marca = formData.get("entrada_marca") as string
    const entrada_modelo = formData.get("entrada_modelo") as string
    const entrada_versao = formData.get("entrada_versao") as string
    const entrada_ano_fabricacao = formData.get("entrada_ano_fabricacao")
      ? Number.parseInt(formData.get("entrada_ano_fabricacao") as string)
      : null
    const entrada_ano_modelo = formData.get("entrada_ano_modelo")
      ? Number.parseInt(formData.get("entrada_ano_modelo") as string)
      : null
    const entrada_valor = formData.get("entrada_valor") ? Number.parseFloat(formData.get("entrada_valor") as string) : 0

    let entrada_id = null
    let valor_venda_liquido = valor_venda

    if (tem_entrada && entrada_placa) {
      const veiculoExistente = await sql`
        SELECT id FROM veiculos WHERE placa = ${entrada_placa.toUpperCase()}
      `

      if (veiculoExistente.length > 0) {
        return {
          success: false,
          error: `Placa ${entrada_placa} já cadastrada. Verifique o veículo de entrada.`,
        }
      }

      const resultEntrada = await sql`
        INSERT INTO veiculos (
          tipo, placa, marca, modelo, versao, 
          ano_fabricacao, ano_modelo, valor_compra, status
        )
        VALUES (
          ${entrada_tipo}, ${entrada_placa.toUpperCase()}, ${entrada_marca}, 
          ${entrada_modelo}, ${entrada_versao}, ${entrada_ano_fabricacao}, 
          ${entrada_ano_modelo}, ${entrada_valor}, 'ativo'
        )
        RETURNING id
      `
      entrada_id = resultEntrada[0].id

      valor_venda_liquido = valor_venda - entrada_valor
      await descontarCompra(entrada_valor)
    }

    await sql`
      UPDATE veiculos 
      SET status = 'vendido',
          valor_venda = ${valor_venda},
          veiculo_entrada_id = ${entrada_id},
          valor_entrada = ${entrada_valor},
          data_venda = CURRENT_TIMESTAMP
      WHERE id = ${veiculo_id}
    `

    await adicionarVenda(valor_venda_liquido)

    revalidatePath("/")
    revalidatePath("/vendidos")
    return { success: true }
  } catch (error) {
    console.error("Erro ao vender veículo:", error)
    return { success: false, error: "Erro ao registrar venda" }
  }
}

export async function restaurarVeiculo(veiculoId: number) {
  try {
    const veiculo = await sql`
      SELECT v.*, ve.placa as entrada_placa, ve.marca as entrada_marca, ve.modelo as entrada_modelo
      FROM veiculos v
      LEFT JOIN veiculos ve ON ve.id = v.veiculo_entrada_id
      WHERE v.id = ${veiculoId}
    `

    if (veiculo.length === 0) {
      return { success: false, error: "Veículo não encontrado" }
    }

    const veiculoData = veiculo[0]

    // Reverte o valor de venda do caixa
    const valorVendaLiquido = Number(veiculoData.valor_venda) - Number(veiculoData.valor_entrada || 0)
    await sql`
      UPDATE caixa 
      SET saldo = saldo - ${valorVendaLiquido},
          ultima_atualizacao = CURRENT_TIMESTAMP
      WHERE id = (SELECT id FROM caixa ORDER BY id LIMIT 1)
    `

    // Devolve o valor de compra ao caixa (pois o veículo voltou ao estoque)
    await sql`
      UPDATE caixa 
      SET saldo = saldo + ${veiculoData.valor_compra},
          ultima_atualizacao = CURRENT_TIMESTAMP
      WHERE id = (SELECT id FROM caixa ORDER BY id LIMIT 1)
    `

    // Remove veículo de entrada se existir
    if (veiculoData.veiculo_entrada_id) {
      await sql`
        UPDATE caixa 
        SET saldo = saldo + ${veiculoData.valor_entrada},
            ultima_atualizacao = CURRENT_TIMESTAMP
        WHERE id = (SELECT id FROM caixa ORDER BY id LIMIT 1)
      `

      // Remove gastos do veículo de entrada antes de deletá-lo
      await sql`DELETE FROM gastos WHERE veiculo_id = ${veiculoData.veiculo_entrada_id}`
      await sql`DELETE FROM veiculos WHERE id = ${veiculoData.veiculo_entrada_id}`
    }

    // Restaura o veículo para ativo mantendo os gastos
    await sql`
      UPDATE veiculos 
      SET status = 'ativo',
          valor_venda = NULL,
          veiculo_entrada_id = NULL,
          valor_entrada = NULL,
          data_venda = NULL
      WHERE id = ${veiculoId}
    `
    // Nota: Os gastos não são deletados, permanecendo vinculados ao veículo

    revalidatePath("/")
    revalidatePath("/vendidos")
    return { success: true }
  } catch (error) {
    console.error("Erro ao restaurar veículo:", error)
    return { success: false, error: "Erro ao restaurar veículo" }
  }
}

export async function listarVeiculosVendidos() {
  try {
    const veiculos = await sql`
      SELECT 
        v.*,
        COALESCE(SUM(g.valor), 0) as total_gastos,
        (v.valor_venda - v.valor_compra - COALESCE(SUM(g.valor), 0)) as lucro
      FROM veiculos v
      LEFT JOIN gastos g ON g.veiculo_id = v.id
      WHERE v.status = 'vendido'
      GROUP BY v.id
      ORDER BY v.data_venda DESC
    `
    return veiculos
  } catch (error) {
    console.error("Erro ao listar veículos vendidos:", error)
    return []
  }
}

export async function deletarVeiculoVendido(veiculoId: number) {
  try {
    const veiculo = await sql`
      SELECT v.*, ve.placa as entrada_placa, ve.marca as entrada_marca, ve.modelo as entrada_modelo
      FROM veiculos v
      LEFT JOIN veiculos ve ON ve.id = v.veiculo_entrada_id
      WHERE v.id = ${veiculoId}
    `

    if (veiculo.length === 0) {
      return { success: false, error: "Veículo não encontrado" }
    }

    const veiculoData = veiculo[0]

    // Remove o veículo de entrada se existir
    if (veiculoData.veiculo_entrada_id) {
      await sql`DELETE FROM gastos WHERE veiculo_id = ${veiculoData.veiculo_entrada_id}`
      await sql`DELETE FROM veiculos WHERE id = ${veiculoData.veiculo_entrada_id}`
    }

    // Remove gastos do veículo
    await sql`DELETE FROM gastos WHERE veiculo_id = ${veiculoId}`

    // Remove o veículo
    await sql`DELETE FROM veiculos WHERE id = ${veiculoId}`

    revalidatePath("/vendidos")
    return { success: true }
  } catch (error) {
    console.error("Erro ao deletar veículo:", error)
    return { success: false, error: "Erro ao deletar veículo" }
  }
}
