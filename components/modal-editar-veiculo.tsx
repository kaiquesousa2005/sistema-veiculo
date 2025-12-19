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
import { Pencil } from "lucide-react"
import { editarVeiculo } from "@/app/actions/veiculos"
import { useToast } from "@/hooks/use-toast"

interface ModalEditarVeiculoProps {
  veiculo: {
    id: number
    tipo: string
    placa?: string
    marca: string
    modelo: string
    versao?: string
    ano_fabricacao: number
    ano_modelo: number
    valor_compra: number
  }
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
}

export function ModalEditarVeiculo({ veiculo, variant = "outline", size = "sm" }: ModalEditarVeiculoProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    formData.append("id", veiculo.id.toString())

    const result = await editarVeiculo(formData)

    if (result.success) {
      toast({
        title: "Veículo atualizado",
        description: "As informações foram atualizadas com sucesso.",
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size}>
          <Pencil className="h-4 w-4 mr-2" />
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Editar Veículo</DialogTitle>
            <DialogDescription>Atualize as informações do veículo cadastrado</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="tipo">Tipo</Label>
              <Select name="tipo" defaultValue={veiculo.tipo} required>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="carro">Carro</SelectItem>
                  <SelectItem value="moto">Moto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="placa">Placa</Label>
              <Input
                id="placa"
                name="placa"
                placeholder="ABC-1234"
                defaultValue={veiculo.placa}
                maxLength={8}
                required
                className="uppercase"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="marca">Marca</Label>
                <Input id="marca" name="marca" placeholder="Ex: Toyota" defaultValue={veiculo.marca} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="modelo">Modelo</Label>
                <Input id="modelo" name="modelo" placeholder="Ex: Corolla" defaultValue={veiculo.modelo} required />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="versao">Versão</Label>
              <Input id="versao" name="versao" placeholder="Ex: XEi 2.0" defaultValue={veiculo.versao} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="ano_fabricacao">Ano Fabricação</Label>
                <Input
                  id="ano_fabricacao"
                  name="ano_fabricacao"
                  type="number"
                  placeholder="2023"
                  defaultValue={veiculo.ano_fabricacao}
                  required
                  min="1900"
                  max="2100"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ano_modelo">Ano Modelo</Label>
                <Input
                  id="ano_modelo"
                  name="ano_modelo"
                  type="number"
                  placeholder="2024"
                  defaultValue={veiculo.ano_modelo}
                  required
                  min="1900"
                  max="2100"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="valor_compra">Valor de Compra</Label>
              <Input
                id="valor_compra"
                name="valor_compra"
                type="number"
                step="0.01"
                placeholder="50000.00"
                defaultValue={veiculo.valor_compra}
                required
                min="0"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Salvando..." : "Salvar Alterações"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
