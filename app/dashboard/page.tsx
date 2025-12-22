import { obterDadosDashboard } from "@/app/actions/dashboard"
import { CardEstatistica } from "@/components/dashboard/card-estatistica"
import { GraficoVendasMensais } from "@/components/dashboard/grafico-vendas-mensais"
import { GraficoGastosCategoria } from "@/components/dashboard/grafico-gastos-categoria"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Car, TrendingUp, DollarSign, Receipt, Target } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const dados = await obterDadosDashboard()

  // Preparar dados para gráfico de vendas mensais
  const dadosVendasMensais = dados.vendasMensais.map((v: any) => ({
    mes: new Date(v.mes + "-01").toLocaleDateString("pt-BR", { month: "short", year: "2-digit" }),
    quantidade: Number(v.quantidade),
    vendas: Number(v.total_vendas),
    lucro: Number(v.lucro_bruto),
  }))

  // Preparar dados para gráfico de gastos por categoria
  const dadosGastosPorCategoria = dados.gastosPorCategoria
    .filter((c: any) => Number(c.total) > 0)
    .map((c: any) => ({
      name: c.nome,
      value: Number(c.total),
      cor: c.cor,
    }))

  const margemLucro = dados.totalVendas > 0 ? (dados.lucroTotal / dados.totalVendas) * 100 : 0

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon">
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">Análise completa do seu negócio</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Cards de Estatísticas Principais */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Visão Geral</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <CardEstatistica
              titulo="Veículos Ativos"
              valor={dados.veiculosAtivos.toString()}
              descricao="Em estoque"
              icone={Car}
              cor="primary"
            />
            <CardEstatistica
              titulo="Capital Investido"
              valor={new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
                minimumFractionDigits: 0,
              }).format(dados.capitalAtivo)}
              descricao="Compra + gastos ativos"
              icone={DollarSign}
              cor="primary"
            />
            <CardEstatistica
              titulo="Total em Vendas"
              valor={new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
                minimumFractionDigits: 0,
              }).format(dados.totalVendas)}
              descricao={`${dados.veiculosVendidos} veículos vendidos`}
              icone={Receipt}
              cor="primary"
            />
            <CardEstatistica
              titulo="Lucro Total"
              valor={new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
                minimumFractionDigits: 0,
              }).format(dados.lucroTotal)}
              descricao={`Margem: ${margemLucro.toFixed(1)}%`}
              icone={TrendingUp}
              cor={dados.lucroTotal >= 0 ? "green-600" : "red-600"}
              destaque
            />
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gráfico de Vendas Mensais */}
          <GraficoVendasMensais dados={dadosVendasMensais} />
          {/* Gráfico de Gastos por Categoria */}
          <GraficoGastosCategoria dados={dadosGastosPorCategoria} />
        </div>

        {/* Top Veículos Mais Lucrativos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Top 5 Veículos Mais Lucrativos
            </CardTitle>
          </CardHeader>
          <CardContent>
            {dados.topVeiculos.length > 0 ? (
              <div className="space-y-4">
                {dados.topVeiculos.map((veiculo: any, index: number) => {
                  const lucro = Number(veiculo.lucro)
                  return (
                    <div key={veiculo.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold">
                            {veiculo.marca} {veiculo.modelo}
                          </p>
                          {veiculo.versao && <p className="text-sm text-muted-foreground">{veiculo.versao}</p>}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Lucro</p>
                        <p className={`text-lg font-bold ${lucro >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          }).format(lucro)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">Nenhum veículo vendido ainda</div>
            )}
          </CardContent>
        </Card>

        {/* Resumo de Gastos */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Resumo de Gastos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Gastos em Veículos Ativos</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(dados.totalGastosAtivos)}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Gastos em Veículos Vendidos</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(dados.totalGastosVendidos)}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Total Geral de Gastos</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(dados.totalGastosAtivos + dados.totalGastosVendidos)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
