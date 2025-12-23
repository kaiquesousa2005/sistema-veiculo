"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { excluirGasto } from "@/app/actions/gastos"
import { useToast } from "@/hooks/use-toast"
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

interface TabelaGastosProps {
  gastos: Array<{
    id: number
    descricao: string
    valor: number
    data_gasto: string
    categoria_nome: string
    categoria_cor: string
    veiculo_id: number
  }>
}

export function TabelaGastos({ gastos }: TabelaGastosProps) {
  const { toast } = useToast()

  console.log("[v0] Gastos recebidos na tabela:", gastos)
  if (gastos.length > 0) {
    console.log("[v0] Primeira data_gasto:", gastos[0].data_gasto)
    console.log("[v0] Tipo da primeira data_gasto:", typeof gastos[0].data_gasto)
    console.log("[v0] Tentando converter para Date:", new Date(gastos[0].data_gasto))
  }

  async function handleExcluir(id: number, veiculoId: number) {
    const result = await excluirGasto(id, veiculoId)
    if (result.success) {
      toast({
        title: "Gasto excluído",
        description: "O gasto foi removido com sucesso.",
      })
    } else {
      toast({
        title: "Erro",
        description: result.error,
        variant: "destructive",
      })
    }
  }

  // Agrupar gastos por categoria
  const gastosPorCategoria = gastos.reduce(
    (acc, gasto) => {
      const categoria = gasto.categoria_nome
      if (!acc[categoria]) {
        acc[categoria] = {
          gastos: [],
          total: 0,
          cor: gasto.categoria_cor,
        }
      }
      acc[categoria].gastos.push(gasto)
      acc[categoria].total += Number(gasto.valor)
      return acc
    },
    {} as Record<string, { gastos: typeof gastos; total: number; cor: string }>,
  )

  const totalGeral = gastos.reduce((sum, g) => sum + Number(g.valor), 0)

  return (
    <div className="space-y-6">
      {Object.entries(gastosPorCategoria).map(([categoria, dados]) => (
        <div key={categoria} className="border rounded-lg overflow-hidden">
          <div className="bg-muted px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: dados.cor }} />
              <h3 className="font-semibold">{categoria}</h3>
              <Badge variant="secondary">{dados.gastos.length} gastos</Badge>
            </div>
            <p className="font-bold">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(dados.total)}
            </p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dados.gastos.map((gasto) => {
                console.log(`[v0] Formatando data do gasto ${gasto.id}:`, gasto.data_gasto)
                const dataFormatada = new Date(gasto.data_gasto).toLocaleDateString("pt-BR", {
                  timeZone: "UTC",
                })
                console.log(`[v0] Data formatada:`, dataFormatada)

                return (
                  <TableRow key={gasto.id}>
                    <TableCell>{dataFormatada}</TableCell>
                    <TableCell>{gasto.descricao}</TableCell>
                    <TableCell className="text-right font-medium">
                      {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(gasto.valor)}
                    </TableCell>
                    <TableCell>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Excluir gasto?</AlertDialogTitle>
                            <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleExcluir(gasto.id, gasto.veiculo_id)}>
                              Excluir
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      ))}

      {gastos.length === 0 && (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">Nenhum gasto registrado ainda</p>
        </div>
      )}

      {gastos.length > 0 && (
        <div className="border-t pt-4 flex justify-between items-center">
          <span className="text-lg font-semibold">Total Geral</span>
          <span className="text-2xl font-bold">
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(totalGeral)}
          </span>
        </div>
      )}
    </div>
  )
}
