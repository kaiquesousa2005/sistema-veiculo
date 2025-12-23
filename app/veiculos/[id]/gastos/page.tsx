import { obterVeiculo, listarGastosVeiculo, listarCategorias } from "@/app/actions/gastos"
import { ModalAdicionarGasto } from "@/components/modal-adicionar-gasto"
import { TabelaGastos } from "@/components/tabela-gastos"
import { BotaoExportarPdf } from "@/components/botao-exportar-pdf"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Car, Bike } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function GastosVeiculoPage({ params }: PageProps) {
  const { id } = await params
  const veiculoId = Number.parseInt(id)

  const [veiculo, gastos, categorias] = await Promise.all([
    obterVeiculo(veiculoId),
    listarGastosVeiculo(veiculoId),
    listarCategorias(),
  ])

  if (!veiculo) {
    notFound()
  }

  const totalGastos = gastos.reduce((sum, g) => sum + Number(g.valor), 0)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button asChild variant="ghost" size="icon">
                <Link href="/">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <div>
                <div className="flex items-center gap-2">
                  {veiculo.tipo === "carro" ? <Car className="h-5 w-5" /> : <Bike className="h-5 w-5" />}
                  <h1 className="text-2xl font-bold">
                    {veiculo.marca} {veiculo.modelo}
                  </h1>
                </div>
                <p className="text-muted-foreground">
                  {veiculo.versao && `${veiculo.versao} - `}
                  {veiculo.ano_fabricacao}/{veiculo.ano_modelo}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <BotaoExportarPdf veiculo={veiculo} gastos={gastos} />
              <ModalAdicionarGasto veiculoId={veiculoId} categorias={categorias} />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Valor de Compra</p>
            <p className="text-2xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(veiculo.valor_compra)}
            </p>
          </div>
          <div className="bg-card border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Total em Gastos</p>
            <p className="text-2xl font-bold text-destructive">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(totalGastos)}
            </p>
          </div>
          <div className="bg-card border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-2">Custo Total</p>
            <p className="text-2xl font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(Number(veiculo.valor_compra) + totalGastos)}
            </p>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Histórico de Gastos</h2>
          <TabelaGastos gastos={gastos} />
        </div>
      </main>
    </div>
  )
}
