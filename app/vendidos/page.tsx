import { listarVeiculosVendidos } from "@/app/actions/vendas"
import { CardVeiculoVendido } from "@/components/card-veiculo-vendido"
import { Button } from "@/components/ui/button"
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react"
import Link from "next/link"

export default async function VendidosPage() {
  const veiculos = await listarVeiculosVendidos()

  const totalLucro = veiculos.reduce((sum, v) => sum + Number(v.lucro), 0)
  const totalVendas = veiculos.reduce((sum, v) => sum + Number(v.valor_venda), 0)
  const veiculosComLucro = veiculos.filter((v) => Number(v.lucro) > 0).length
  const veiculosComPrejuizo = veiculos.filter((v) => Number(v.lucro) <= 0).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <header className="border-b bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon">
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Veículos Vendidos
              </h1>
              <p className="text-muted-foreground">Histórico completo de vendas</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
            <p className="text-sm text-blue-100 mb-2 font-medium">Total de Vendas</p>
            <p className="text-3xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(totalVendas)}
            </p>
          </div>
          <div
            className={`bg-gradient-to-br ${totalLucro >= 0 ? "from-green-500 to-emerald-600" : "from-red-500 to-red-600"} text-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow`}
          >
            <p className="text-sm text-white/90 mb-2 font-medium">Lucro Total</p>
            <p className="text-3xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(totalLucro)}
            </p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
            <p className="text-sm text-emerald-100 mb-2 flex items-center gap-2 font-medium">
              <TrendingUp className="h-4 w-4" />
              Com Lucro
            </p>
            <p className="text-3xl font-bold">{veiculosComLucro}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow">
            <p className="text-sm text-orange-100 mb-2 flex items-center gap-2 font-medium">
              <TrendingDown className="h-4 w-4" />
              Com Prejuízo
            </p>
            <p className="text-3xl font-bold">{veiculosComPrejuizo}</p>
          </div>
        </div>

        {veiculos.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed rounded-2xl bg-white/50">
            <p className="text-muted-foreground text-lg">Nenhum veículo vendido ainda</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {veiculos.map((veiculo: any) => (
              <CardVeiculoVendido key={veiculo.id} veiculo={veiculo} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
