"use server"

import { sql } from "@/lib/db"

export async function obterDadosDashboard() {
  try {
    console.log("[v0] Buscando dados do dashboard...")

    // Estatísticas gerais
    const [stats] = await sql`
      SELECT 
        COUNT(*) FILTER (WHERE status = 'ativo') as veiculos_ativos,
        COUNT(*) FILTER (WHERE status = 'vendido') as veiculos_vendidos,
        COALESCE(SUM(valor_compra) FILTER (WHERE status = 'ativo'), 0) as capital_investido_ativo,
        COALESCE(SUM(valor_venda) FILTER (WHERE status = 'vendido'), 0) as total_vendas,
        COALESCE(SUM(valor_compra) FILTER (WHERE status = 'vendido'), 0) as custo_vendidos
      FROM veiculos
    `

    console.log("[v0] Stats:", stats)

    // Total de gastos em veículos ativos
    const [gastosAtivos] = await sql`
      SELECT COALESCE(SUM(g.valor), 0) as total_gastos_ativos
      FROM gastos g
      JOIN veiculos v ON v.id = g.veiculo_id
      WHERE v.status = 'ativo'
    `

    console.log("[v0] Gastos ativos:", gastosAtivos)

    // Total de gastos em veículos vendidos
    const [gastosVendidos] = await sql`
      SELECT COALESCE(SUM(g.valor), 0) as total_gastos_vendidos
      FROM gastos g
      JOIN veiculos v ON v.id = g.veiculo_id
      WHERE v.status = 'vendido'
    `

    console.log("[v0] Gastos vendidos:", gastosVendidos)

    // Gastos por categoria
    const gastosPorCategoriaRaw = await sql`
      SELECT 
        c.nome,
        c.cor,
        COALESCE(SUM(g.valor), 0) as total
      FROM categorias_gastos c
      LEFT JOIN gastos g ON g.categoria_id = c.id
      GROUP BY c.id, c.nome, c.cor
      ORDER BY total DESC
    `

    const gastosPorCategoria = gastosPorCategoriaRaw.map((item) => ({
      nome: item.nome,
      cor: item.cor,
      total: Number(item.total),
    }))

    console.log("[v0] Gastos por categoria:", gastosPorCategoria)

    // Vendas mensais (últimos 6 meses)
    const vendasMensais = await sql`
      SELECT 
        TO_CHAR(data_venda, 'YYYY-MM') as mes,
        COUNT(*) as quantidade,
        SUM(valor_venda) as total_vendas,
        SUM(valor_venda - valor_compra) as lucro_bruto
      FROM veiculos
      WHERE status = 'vendido' 
        AND data_venda >= CURRENT_DATE - INTERVAL '6 months'
      GROUP BY TO_CHAR(data_venda, 'YYYY-MM')
      ORDER BY mes
    `

    console.log("[v0] Vendas mensais:", vendasMensais)

    // Top 5 veículos mais lucrativos
    const topVeiculos = await sql`
      SELECT 
        v.id,
        v.marca,
        v.modelo,
        v.versao,
        v.valor_venda,
        v.valor_compra,
        COALESCE(SUM(g.valor), 0) as total_gastos,
        (v.valor_venda - v.valor_compra - COALESCE(SUM(g.valor), 0)) as lucro
      FROM veiculos v
      LEFT JOIN gastos g ON g.veiculo_id = v.id
      WHERE v.status = 'vendido'
      GROUP BY v.id
      ORDER BY lucro DESC
      LIMIT 5
    `

    console.log("[v0] Top veículos:", topVeiculos)

    const capitalAtivo = Number(stats.capital_investido_ativo) + Number(gastosAtivos.total_gastos_ativos)
    const lucroTotal =
      Number(stats.total_vendas) - Number(stats.custo_vendidos) - Number(gastosVendidos.total_gastos_vendidos)

    return {
      veiculosAtivos: Number(stats.veiculos_ativos),
      veiculosVendidos: Number(stats.veiculos_vendidos),
      capitalAtivo,
      totalVendas: Number(stats.total_vendas),
      lucroTotal,
      totalGastosAtivos: Number(gastosAtivos.total_gastos_ativos),
      totalGastosVendidos: Number(gastosVendidos.total_gastos_vendidos),
      gastosPorCategoria,
      vendasMensais,
      topVeiculos,
    }
  } catch (error) {
    console.error("Erro ao obter dados do dashboard:", error)
    return {
      veiculosAtivos: 0,
      veiculosVendidos: 0,
      capitalAtivo: 0,
      totalVendas: 0,
      lucroTotal: 0,
      totalGastosAtivos: 0,
      totalGastosVendidos: 0,
      gastosPorCategoria: [],
      vendasMensais: [],
      topVeiculos: [],
    }
  }
}
