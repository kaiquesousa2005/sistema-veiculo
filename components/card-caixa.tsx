"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Wallet, Edit } from "lucide-react"
import { atualizarSaldoCaixa } from "@/app/actions/caixa"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface CardCaixaProps {
  saldoInicial: number
}

export function CardCaixa({ saldoInicial }: CardCaixaProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [novoSaldo, setNovoSaldo] = useState((saldoInicial || 0).toString())
  const { toast } = useToast()

  async function handleAtualizar() {
    setLoading(true)
    const formData = new FormData()
    formData.append("saldo", novoSaldo)

    const result = await atualizarSaldoCaixa(formData)

    if (result.success) {
      toast({
        title: "Saldo atualizado!",
        description: "O valor do caixa foi atualizado com sucesso.",
      })
      setOpen(false)
    } else {
      toast({
        title: "Erro",
        description: result.error,
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  return (
    <Card className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-balance">
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Caixa da Loja
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="secondary" className="gap-2 bg-white/20 hover:bg-white/30 text-white border-0">
                <Edit className="h-4 w-4" />
                Editar
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Atualizar Saldo do Caixa</DialogTitle>
                <DialogDescription>
                  Defina o valor total disponível em caixa. Este valor será automaticamente ajustado em compras e
                  vendas.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="saldo">Novo Saldo</Label>
                  <Input
                    id="saldo"
                    type="number"
                    step="0.01"
                    value={novoSaldo}
                    onChange={(e) => setNovoSaldo(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleAtualizar} disabled={loading}>
                  {loading ? "Atualizando..." : "Confirmar"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(saldoInicial || 0)}
        </p>
        <p className="text-sm text-white/80 mt-2">Atualizado automaticamente em compras e vendas</p>
      </CardContent>
    </Card>
  )
}
