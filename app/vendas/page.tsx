import { obterVeiculo } from "@/app/actions/gastos"
import { listarGastosVeiculo } from "@/app/actions/gastos"
import { ModalVenderVeiculo } from "@/components/modal-vender-veiculo"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface PageProps {
  searchParams: Promise<{
    veiculo?: string
  }>
}

export default async function VendasPage({ searchParams }: PageProps) {
  const params = await searchParams
  const veiculoId = params.veiculo ? Number.parseInt(params.veiculo) : null

  let veiculoData = null

  if (veiculoId) {
    const [veiculo, gastos] = await Promise.all([obterVeiculo(veiculoId), listarGastosVeiculo(veiculoId)])

    if (veiculo) {
      const totalGastos = gastos.reduce((sum, g) => sum + Number(g.valor), 0)
      veiculoData = {
        ...veiculo,
        total_gastos: totalGastos,
      }
    }
  }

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
              <h1 className="text-2xl font-bold">Registrar Venda</h1>
              <p className="text-muted-foreground">Finalize a venda do veículo</p>
            </div>
          </div>
        </div>
      </header>

      <ModalVenderVeiculo veiculo={veiculoData} />
    </div>
  )
}
