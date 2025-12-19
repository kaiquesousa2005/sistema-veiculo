"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { venderVeiculo } from "@/app/actions/vendas"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { TrendingUp, TrendingDown, Car, Bike, Hash, Plus } from "lucide-react"

interface ModalVenderVeiculoProps {
  veiculo: {
    id: number
    marca: string
    modelo: string
    versao?: string
    valor_compra: number
    total_gastos: number
  } | null
}

export function ModalVenderVeiculo({ veiculo }: ModalVenderVeiculoProps) {
  const [loading, setLoading] = useState(false)
  const [valorVenda, setValorVenda] = useState("")
  const [temEntrada, setTemEntrada] = useState(false)
  const [entradaTipo, setEntradaTipo] = useState<"carro" | "moto">("carro")
  const [entradaValor, setEntradaValor] = useState("")
  const { toast } = useToast()
  const router = useRouter()

  const open = !!veiculo

  useEffect(() => {
    if (!veiculo) {
      setValorVenda("")
      setTemEntrada(false)
      setEntradaValor("")
    }
  }, [veiculo])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!veiculo) return

    setLoading(true)

    const formData = new FormData(e.currentTarget)
    formData.append("veiculo_id", veiculo.id.toString())
    formData.append("valor_venda", valorVenda)
    formData.append("tem_entrada", temEntrada.toString())

    const result = await venderVeiculo(formData)

    if (result.success) {
      toast({
        title: "Veículo vendido!",
        description: temEntrada
          ? "A venda foi registrada e o veículo de entrada foi adicionado ao estoque."
          : "A venda foi registrada com sucesso.",
      })
      router.push("/")
    } else {
      toast({
        title: "Erro",
        description: result.error,
        variant: "destructive",
      })
    }

    setLoading(false)
  }

  function handleClose() {
    router.push("/")
  }

  if (!veiculo) return null

  const custoTotal = Number(veiculo.valor_compra) + Number(veiculo.total_gastos)
  const valorVendaNum = Number.parseFloat(valorVenda) || 0
  const valorEntradaNum = Number.parseFloat(entradaValor) || 0
  const valorLiquido = temEntrada ? valorVendaNum - valorEntradaNum : valorVendaNum
  const lucroEstimado = valorLiquido - custoTotal
  const isLucro = lucroEstimado > 0

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Registrar Venda</DialogTitle>
            <DialogDescription>
              {veiculo.marca} {veiculo.modelo}
              {veiculo.versao && ` - ${veiculo.versao}`}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Valor Compra</p>
                <p className="font-semibold">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(veiculo.valor_compra)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Gastos</p>
                <p className="font-semibold text-destructive">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(veiculo.total_gastos)}
                </p>
              </div>
            </div>

            <div className="p-4 bg-primary/10 rounded-lg border-2 border-primary/20">
              <p className="text-xs text-muted-foreground mb-1">Custo Total</p>
              <p className="text-xl font-bold text-primary">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(custoTotal)}
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="valor_venda">Valor da Venda</Label>
              <Input
                id="valor_venda"
                type="number"
                step="0.01"
                placeholder="65000.00"
                value={valorVenda}
                onChange={(e) => setValorVenda(e.target.value)}
                required
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 bg-accent/10 rounded-lg border border-accent/20">
              <div className="flex items-center gap-3">
                <Plus className="h-5 w-5 text-accent" />
                <div>
                  <Label htmlFor="tem_entrada" className="text-base font-semibold">
                    Receber Veículo de Entrada
                  </Label>
                  <p className="text-xs text-muted-foreground">Adicionar veículo usado como parte do pagamento</p>
                </div>
              </div>
              <Switch id="tem_entrada" checked={temEntrada} onCheckedChange={setTemEntrada} />
            </div>

            {temEntrada && (
              <div className="space-y-4 p-4 bg-accent/5 rounded-lg border-2 border-accent/30">
                <h4 className="font-semibold flex items-center gap-2 text-accent">
                  <Car className="h-4 w-4" />
                  Dados do Veículo de Entrada
                </h4>

                <div className="grid gap-2">
                  <Label htmlFor="entrada_tipo">Tipo</Label>
                  <Select
                    name="entrada_tipo"
                    value={entradaTipo}
                    onValueChange={(v) => setEntradaTipo(v as "carro" | "moto")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="carro">
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4" />
                          Carro
                        </div>
                      </SelectItem>
                      <SelectItem value="moto">
                        <div className="flex items-center gap-2">
                          <Bike className="h-4 w-4" />
                          Moto
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="entrada_placa" className="flex items-center gap-2">
                    <Hash className="h-4 w-4" />
                    Placa
                  </Label>
                  <Input
                    id="entrada_placa"
                    name="entrada_placa"
                    placeholder="ABC1D23"
                    maxLength={7}
                    className="uppercase"
                    onChange={(e) => {
                      e.target.value = e.target.value.toUpperCase()
                    }}
                    required={temEntrada}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="entrada_marca">Marca</Label>
                    <Input id="entrada_marca" name="entrada_marca" placeholder="Ex: Fiat" required={temEntrada} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="entrada_modelo">Modelo</Label>
                    <Input id="entrada_modelo" name="entrada_modelo" placeholder="Ex: Uno" required={temEntrada} />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="entrada_versao">Versão</Label>
                  <Input id="entrada_versao" name="entrada_versao" placeholder="Ex: Vivace 1.0" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="entrada_ano_fabricacao">Ano Fabricação</Label>
                    <Input
                      id="entrada_ano_fabricacao"
                      name="entrada_ano_fabricacao"
                      type="number"
                      placeholder="2015"
                      min="1900"
                      max={new Date().getFullYear() + 1}
                      required={temEntrada}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="entrada_ano_modelo">Ano Modelo</Label>
                    <Input
                      id="entrada_ano_modelo"
                      name="entrada_ano_modelo"
                      type="number"
                      placeholder="2016"
                      min="1900"
                      max={new Date().getFullYear() + 1}
                      required={temEntrada}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="entrada_valor">Valor Avaliado do Veículo de Entrada</Label>
                  <Input
                    id="entrada_valor"
                    name="entrada_valor"
                    type="number"
                    step="0.01"
                    placeholder="15000.00"
                    value={entradaValor}
                    onChange={(e) => setEntradaValor(e.target.value)}
                    required={temEntrada}
                  />
                  <p className="text-xs text-muted-foreground">
                    Este será o valor de compra do veículo de entrada no estoque
                  </p>
                </div>
              </div>
            )}

            {valorVenda && (
              <>
                {temEntrada && valorEntradaNum > 0 && (
                  <div className="p-4 bg-secondary/10 rounded-lg border-2 border-secondary/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Valor da Venda</span>
                      <span className="font-semibold">
                        {new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(valorVendaNum)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">(-) Veículo de Entrada</span>
                      <span className="font-semibold text-accent">
                        {new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(valorEntradaNum)}
                      </span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Valor Líquido</span>
                      <span className="text-xl font-bold text-secondary">
                        {new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(valorLiquido)}
                      </span>
                    </div>
                  </div>
                )}

                <div
                  className={`p-4 rounded-lg border-2 ${
                    isLucro
                      ? "bg-green-50 dark:bg-green-950/20 border-green-500"
                      : "bg-red-50 dark:bg-red-950/20 border-red-500"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {isLucro ? (
                        <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                      )}
                      <span className="font-semibold">{isLucro ? "Lucro" : "Prejuízo"}</span>
                    </div>
                    <span
                      className={`text-2xl font-bold ${
                        isLucro ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {new Intl.NumberFormat("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }).format(Math.abs(lucroEstimado))}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || !valorVenda} className="bg-secondary hover:bg-secondary/90">
              {loading ? "Registrando..." : "Confirmar Venda"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
