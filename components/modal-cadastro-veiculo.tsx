"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Car, Bike, Plus, Hash } from "lucide-react"
import { cadastrarVeiculo } from "@/app/actions/veiculos"
import { useToast } from "@/hooks/use-toast"

export function ModalCadastroVeiculo() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [tipo, setTipo] = useState<"carro" | "moto">("carro")
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const result = await cadastrarVeiculo(formData)

    if (result.success) {
      toast({
        title: "Veículo cadastrado!",
        description: "O veículo foi adicionado ao estoque com sucesso.",
      })
      setOpen(false)
      e.currentTarget.reset()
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <Plus className="h-5 w-5" />
          Cadastrar Veículo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Cadastrar Novo Veículo</DialogTitle>
            <DialogDescription>Preencha as informações do veículo adquirido</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="tipo">Tipo de Veículo</Label>
              <Select name="tipo" value={tipo} onValueChange={(v) => setTipo(v as "carro" | "moto")} required>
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
              <Label htmlFor="placa" className="flex items-center gap-2">
                <Hash className="h-4 w-4" />
                Placa
              </Label>
              <Input
                id="placa"
                name="placa"
                placeholder="ABC1D23"
                maxLength={7}
                className="uppercase"
                onChange={(e) => {
                  e.target.value = e.target.value.toUpperCase()
                }}
                required
              />
              <p className="text-xs text-muted-foreground">
                Formato: ABC1D23 ou ABC1234. Evita duplicidade de cadastros.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="marca">Marca</Label>
                <Input id="marca" name="marca" placeholder="Ex: Toyota" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="modelo">Modelo</Label>
                <Input id="modelo" name="modelo" placeholder="Ex: Corolla" required />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="versao">Versão</Label>
              <Input id="versao" name="versao" placeholder="Ex: XEi 2.0" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="ano_fabricacao">Ano Fabricação</Label>
                <Input
                  id="ano_fabricacao"
                  name="ano_fabricacao"
                  type="number"
                  placeholder="2020"
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ano_modelo">Ano Modelo</Label>
                <Input
                  id="ano_modelo"
                  name="ano_modelo"
                  type="number"
                  placeholder="2021"
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  required
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="valor_compra">Valor da Compra</Label>
              <Input id="valor_compra" name="valor_compra" type="number" step="0.01" placeholder="50000.00" required />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Cadastrando..." : "Cadastrar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
