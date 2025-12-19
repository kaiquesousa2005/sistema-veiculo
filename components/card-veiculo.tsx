"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Car, Bike, Calendar, Wrench, CheckCircle2, Trash2, Hash } from "lucide-react"
import Link from "next/link"
import { excluirVeiculo } from "@/app/actions/veiculos"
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

interface CardVeiculoProps {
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
    total_gastos: number
  }
}

export function CardVeiculo({ veiculo }: CardVeiculoProps) {
  const { toast } = useToast()

  const valorTotal = Number(veiculo.valor_compra) + Number(veiculo.total_gastos)

  async function handleExcluir() {
    const result = await excluirVeiculo(veiculo.id)
    if (result.success) {
      toast({
        title: "Veículo excluído",
        description: "O veículo foi removido do sistema.",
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
          <Badge variant="secondary" className="font-semibold">
            {veiculo.tipo}
          </Badge>
        </div>
        {veiculo.versao && <p className="text-sm text-muted-foreground">{veiculo.versao}</p>}
        {veiculo.placa && (
          <div className="flex items-center gap-1.5 mt-2">
            <Hash className="h-3.5 w-3.5 text-muted-foreground" />
            <Badge variant="outline" className="font-mono text-xs">
              {veiculo.placa}
            </Badge>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>
            {veiculo.ano_fabricacao}/{veiculo.ano_modelo}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Valor Compra</p>
            <p className="font-semibold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(veiculo.valor_compra)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Gastos</p>
            <p className="font-semibold text-red-600">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(veiculo.total_gastos)}
            </p>
          </div>
        </div>
        <div className="pt-2 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Valor Total</span>
            <span className="font-bold text-lg text-blue-600">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(valorTotal)}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2 flex-wrap">
        <ModalEditarVeiculo veiculo={veiculo} />
        <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
          <Link href={`/veiculos/${veiculo.id}/gastos`}>
            <Wrench className="h-4 w-4 mr-2" />
            Gastos
          </Link>
        </Button>
        <Button asChild size="sm" className="flex-1">
          <Link href={`/vendas?veiculo=${veiculo.id}`}>
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Vender
          </Link>
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm">
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Excluir veículo?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta ação não pode ser desfeita. Todos os gastos relacionados também serão excluídos.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleExcluir}>Excluir</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  )
}
