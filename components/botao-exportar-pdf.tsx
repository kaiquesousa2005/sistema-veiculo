"use client"

import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface BotaoExportarPdfProps {
  veiculo: {
    marca: string
    modelo: string
    versao: string | null
    ano_fabricacao: number
    ano_modelo: number
    placa: string
    valor_compra: number
    tipo: string
  }
  gastos: Array<{
    id: number
    descricao: string
    valor: number
    data_gasto: string
    categoria_nome: string
    categoria_cor: string
  }>
}

export function BotaoExportarPdf({ veiculo, gastos }: BotaoExportarPdfProps) {
  const { toast } = useToast()

  async function gerarPDF() {
    try {
      // Importar jsPDF dinamicamente apenas quando necessário
      const { default: jsPDF } = await import("jspdf")
      await import("jspdf-autotable")

      const doc = new jsPDF()

      // Título principal
      doc.setFontSize(18)
      doc.setFont("helvetica", "bold")
      doc.text("Relatório de Gastos", 105, 15, { align: "center" })

      // Informações do veículo
      doc.setFontSize(12)
      doc.setFont("helvetica", "normal")
      doc.text(`Veículo: ${veiculo.marca} ${veiculo.modelo}`, 15, 30)
      if (veiculo.versao) {
        doc.text(`Versão: ${veiculo.versao}`, 15, 37)
      }
      doc.text(`Ano: ${veiculo.ano_fabricacao}/${veiculo.ano_modelo}`, 15, veiculo.versao ? 44 : 37)
      doc.text(`Placa: ${veiculo.placa}`, 15, veiculo.versao ? 51 : 44)

      const valorCompraFormatado = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(veiculo.valor_compra)
      doc.text(`Valor de Compra: ${valorCompraFormatado}`, 15, veiculo.versao ? 58 : 51)

      // Agrupar gastos por categoria
      const gastosPorCategoria = gastos.reduce(
        (acc, gasto) => {
          const categoria = gasto.categoria_nome
          if (!acc[categoria]) {
            acc[categoria] = {
              gastos: [],
              total: 0,
            }
          }
          acc[categoria].gastos.push(gasto)
          acc[categoria].total += Number(gasto.valor)
          return acc
        },
        {} as Record<string, { gastos: typeof gastos; total: number }>,
      )

      let yPosition = veiculo.versao ? 68 : 61

      // Adicionar tabelas por categoria
      Object.entries(gastosPorCategoria).forEach(([categoria, dados]) => {
        // Cabeçalho da categoria
        doc.setFontSize(12)
        doc.setFont("helvetica", "bold")
        doc.text(`${categoria} (${dados.gastos.length} gastos)`, 15, yPosition)

        const totalCategoriaFormatado = new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(dados.total)
        doc.text(totalCategoriaFormatado, 195, yPosition, { align: "right" })

        yPosition += 5

        // Tabela de gastos da categoria
        const tableData = dados.gastos.map((gasto) => {
          const dataFormatada = new Date(gasto.data_gasto).toLocaleDateString("pt-BR", {
            timeZone: "UTC",
          })
          const valorFormatado = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(gasto.valor)
          return [dataFormatada, gasto.descricao, valorFormatado]
        })
        ;(doc as any).autoTable({
          startY: yPosition,
          head: [["Data", "Descrição", "Valor"]],
          body: tableData,
          theme: "striped",
          headStyles: {
            fillColor: [71, 85, 105],
            textColor: 255,
            fontSize: 10,
            fontStyle: "bold",
          },
          bodyStyles: {
            fontSize: 9,
          },
          columnStyles: {
            0: { cellWidth: 25 },
            1: { cellWidth: 115 },
            2: { cellWidth: 30, halign: "right" },
          },
          margin: { left: 15, right: 15 },
        })

        yPosition = (doc as any).lastAutoTable.finalY + 10
      })

      // Total geral
      const totalGeral = gastos.reduce((sum, g) => sum + Number(g.valor), 0)
      const custoTotal = Number(veiculo.valor_compra) + totalGeral

      doc.setDrawColor(0, 0, 0)
      doc.line(15, yPosition, 195, yPosition)
      yPosition += 8

      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.text("Total em Gastos:", 15, yPosition)
      const totalGeralFormatado = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(totalGeral)
      doc.text(totalGeralFormatado, 195, yPosition, { align: "right" })

      yPosition += 7
      doc.text("Custo Total do Veículo:", 15, yPosition)
      const custoTotalFormatado = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(custoTotal)
      doc.text(custoTotalFormatado, 195, yPosition, { align: "right" })

      // Rodapé
      const dataEmissao = new Date().toLocaleDateString("pt-BR")
      doc.setFontSize(8)
      doc.setFont("helvetica", "normal")
      doc.text(`Emitido em ${dataEmissao}`, 105, 285, { align: "center" })

      // Salvar PDF
      const nomeArquivo = `gastos_${veiculo.marca}_${veiculo.modelo}_${veiculo.placa}.pdf`
        .replace(/\s+/g, "_")
        .toLowerCase()
      doc.save(nomeArquivo)

      toast({
        title: "PDF gerado com sucesso",
        description: "O relatório foi salvo no seu computador.",
      })
    } catch (error) {
      console.error("Erro ao gerar PDF:", error)
      toast({
        title: "Erro ao gerar PDF",
        description: "Não foi possível gerar o relatório.",
        variant: "destructive",
      })
    }
  }

  return (
    <Button onClick={gerarPDF} variant="outline">
      <FileText className="h-4 w-4 mr-2" />
      Exportar PDF
    </Button>
  )
}
