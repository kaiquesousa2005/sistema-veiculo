"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Car, Bike, Calendar, TrendingUp, TrendingDown, Undo2, Trash2 } from "lucide-react"
import { restaurarVeiculo, deletarVeiculoVendido } from "@/app/actions/vendas"
import { useToast } from "@/hooks/use-toast"
import { ModalEditarVeiculo } from "@/components/modal-editar-veiculo"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface CardVeiculoVendidoProps {
  veiculo: {
    id: number
    tipo: "carro" | "moto"
    placa?: string
    marca: string
    modelo: string
    versao?: string
    ano_fabricacao: number
    ano_modelo: number
    valor_compra: number
    valor_venda: number
    total_gastos: number
    lucro: number
    data_venda: string
  }
}

export function CardVeiculoVendido({ veiculo }: CardVeiculoVendidoProps) {
  const { toast } = useToast()
  const isLucro = Number(veiculo.lucro) > 0
  const custoTotal = Number(veiculo.valor_compra) + Number(veiculo.total_gastos)

  async function handleRestaurar() {
    const result = await restaurarVeiculo(veiculo.id)
    if (result.success) {
      toast({
        title: "Veículo restaurado",
        description: "O veículo foi devolvido ao estoque com todos os seus gastos.",
      })
    } else {
      toast({
        title: "Erro",
        description: result.error,
        variant: "destructive",
      })
    }
  }

  async function handleDeletar() {
    const result = await deletarVeiculoVendido(veiculo.id)
    if (result.success) {
      toast({
        title: "Veículo deletado",
        description: "O veículo foi removido permanentemente do sistema.",
      })
    } else {
      toast({
        title: "Erro",
        description: result.error,
        variant: "destructive",
      })
    }
  }

  return (
    <Card className="hover:shadow-xl transition-all hover:-translate-y-1 border-2">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            {veiculo.tipo === "carro" ? (
              <Car className="h-5 w-5 text-primary" />
            ) : (
              <Bike className="h-5 w-5 text-primary" />
            )}
            <CardTitle className="text-lg">
              {veiculo.marca} {veiculo.modelo}
            </CardTitle>
          </div>
          <Badge variant={isLucro ? "default" : "destructive"} className="gap-1">
            {isLucro ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {isLucro ? "Lucro" : "Prejuízo"}
          </Badge>
        </div>
        {veiculo.versao && <p className="text-sm text-muted-foreground">{veiculo.versao}</p>}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>
            {veiculo.ano_fabricacao}/{veiculo.ano_modelo}
          </span>
          <span>•</span>
          <span>Vendido em {new Date(veiculo.data_venda).toLocaleDateString("pt-BR")}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Custo Total</p>
            <p className="font-semibold text-sm">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(custoTotal)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Valor Venda</p>
            <p className="font-semibold text-sm">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(veiculo.valor_venda)}
            </p>
          </div>
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{isLucro ? "Lucro" : "Prejuízo"}</span>
            <span className={`font-bold text-xl ${isLucro ? "text-green-600" : "text-red-600"}`}>
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(Math.abs(veiculo.lucro))}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2 flex-wrap">
        <ModalEditarVeiculo veiculo={veiculo} />
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              <Undo2 className="h-4 w-4 mr-2" />
              Restaurar
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Restaurar veículo ao estoque?</AlertDialogTitle>
              <AlertDialogDescription>
                O veículo será devolvido ao estoque ativo mantendo todos os gastos registrados. O caixa será ajustado
                automaticamente.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleRestaurar}>Restaurar</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm">
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Deletar veículo permanentemente?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta ação não pode ser desfeita. O veículo será removido completamente do sistema.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeletar} className="bg-destructive text-destructive-foreground">
                Deletar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  )
}
