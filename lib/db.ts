import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set")
}

export const sql = neon(process.env.DATABASE_URL)

// Tipos do banco de dados
export interface Veiculo {
  id: number
  tipo: "carro" | "moto"
  marca: string
  modelo: string
  versao?: string
  ano_fabricacao: number
  ano_modelo: number
  valor_compra: number
  status: "ativo" | "vendido"
  valor_venda?: number
  data_compra: string
  data_venda?: string
  created_at: string
  updated_at: string
}

export interface CategoriaGasto {
  id: number
  nome: string
  cor: string
  created_at: string
}

export interface Gasto {
  id: number
  veiculo_id: number
  categoria_id: number
  descricao: string
  valor: number
  data_gasto: string
  created_at: string
  updated_at: string
}

export interface GastoComCategoria extends Gasto {
  categoria_nome: string
  categoria_cor: string
}

export interface VeiculoComGastos extends Veiculo {
  total_gastos: number
  lucro?: number
}
