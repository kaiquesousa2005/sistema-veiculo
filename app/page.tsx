import { listarVeiculosAtivos } from "./actions/veiculos"
import { obterSaldoCaixa } from "./actions/caixa"
import { CardVeiculo } from "@/components/card-veiculo"
import { CardCaixa } from "@/components/card-caixa"
import { ModalCadastroVeiculo } from "@/components/modal-cadastro-veiculo"
import { BotaoLogout } from "@/components/botao-logout"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { LayoutDashboard, TrendingUp } from "lucide-react"

export default async function HomePage() {
  const [veiculos, saldoCaixa] = await Promise.all([listarVeiculosAtivos(), obterSaldoCaixa()])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent text-balance">
                Revenda de Veículos
              </h1>
              <p className="text-muted-foreground mt-1">Gestão completa do seu estoque</p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="outline" className="hover:bg-primary/10 bg-transparent">
                <Link href="/vendidos">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Vendidos
                </Link>
              </Button>
              <Button asChild variant="outline" className="hover:bg-primary/10 bg-transparent">
                <Link href="/dashboard">
                  <LayoutDashboard className="h-4 w-4 mr-2" />
                  Dashboard
                </Link>
              </Button>
              <ModalCadastroVeiculo />
              <BotaoLogout />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <CardCaixa saldoInicial={saldoCaixa} />
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Veículos Ativos</h2>
          <p className="text-muted-foreground">
            Total de {veiculos.length} {veiculos.length === 1 ? "veículo" : "veículos"} em estoque
          </p>
        </div>

        {veiculos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Nenhum veículo cadastrado ainda</p>
            <ModalCadastroVeiculo />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {veiculos.map((veiculo: any) => (
              <CardVeiculo key={veiculo.id} veiculo={veiculo} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
