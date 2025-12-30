"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FileText, Download, Printer } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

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
  const [open, setOpen] = useState(false)
  const [pdfUrl, setPdfUrl] = useState<string>("")

  async function gerarPDF() {
    try {
      // Importar jsPDF dinamicamente apenas quando necessário
      const { default: jsPDF } = await import("jspdf")
      const { default: autoTable } = await import("jspdf-autotable")

      const doc = new jsPDF()

      doc.setFontSize(18)
      doc.setFont("helvetica", "bold")
      doc.setTextColor(37, 99, 235) // Azul
      doc.text("Relatório de Gastos", 105, 15, { align: "center" })

      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.setTextColor(0, 0, 0)
      doc.text("Informações do Veículo", 15, 30)

      doc.setFont("helvetica", "normal")
      doc.setFontSize(10)
      doc.text(`Veículo: ${veiculo.marca} ${veiculo.modelo}`, 15, 38)
      if (veiculo.versao) {
        doc.text(`Versão: ${veiculo.versao}`, 15, 44)
      }
      doc.text(`Ano: ${veiculo.ano_fabricacao}/${veiculo.ano_modelo}`, 15, veiculo.versao ? 50 : 44)
      doc.text(`Placa: ${veiculo.placa}`, 15, veiculo.versao ? 56 : 50)

      const valorCompraFormatado = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(veiculo.valor_compra)
      doc.text(`Valor de Compra: ${valorCompraFormatado}`, 15, veiculo.versao ? 62 : 56)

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

      let yPosition = veiculo.versao ? 75 : 69

      Object.entries(gastosPorCategoria).forEach(([categoria, dados]) => {
        // Cabeçalho da categoria
        doc.setFontSize(11)
        doc.setFont("helvetica", "bold")
        doc.setTextColor(37, 99, 235)
        doc.text(`${categoria}`, 15, yPosition)
        doc.setTextColor(100, 100, 100)
        doc.setFontSize(9)
        doc.text(
          `(${dados.gastos.length} ${dados.gastos.length === 1 ? "gasto" : "gastos"})`,
          15 + doc.getTextWidth(`${categoria} `),
          yPosition,
        )

        const totalCategoriaFormatado = new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(dados.total)
        doc.setFontSize(11)
        doc.setFont("helvetica", "bold")
        doc.setTextColor(220, 38, 38)
        doc.text(totalCategoriaFormatado, 195, yPosition, { align: "right" })

        yPosition += 5

        const tableData = dados.gastos.map((gasto) => {
          // Garante que a data seja formatada corretamente
          const dataObj = new Date(gasto.data_gasto)
          const dataFormatada = dataObj.toLocaleDateString("pt-BR", {
            timeZone: "UTC",
          })
          const valorFormatado = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(gasto.valor)
          return [dataFormatada, gasto.descricao, valorFormatado]
        })
        autoTable(doc, {
          startY: yPosition,
          head: [["Data", "Descrição", "Valor"]],
          body: tableData,
          theme: "striped",
          headStyles: {
            fillColor: [37, 99, 235],
            textColor: 255,
            fontSize: 9,
            fontStyle: "bold",
          },
          bodyStyles: {
            fontSize: 8,
          },
          columnStyles: {
            0: { cellWidth: 25 },
            1: { cellWidth: 115 },
            2: { cellWidth: 30, halign: "right" },
          },
          margin: { left: 15, right: 15 },
        })

        yPosition = (doc as any).lastAutoTable.finalY + 8
      })

      const totalGeral = gastos.reduce((sum, g) => sum + Number(g.valor), 0)
      const custoTotal = Number(veiculo.valor_compra) + totalGeral

      doc.setDrawColor(37, 99, 235)
      doc.setLineWidth(0.5)
      doc.line(15, yPosition, 195, yPosition)
      yPosition += 8

      doc.setFontSize(11)
      doc.setFont("helvetica", "bold")
      doc.setTextColor(0, 0, 0)
      doc.text("Total em Gastos:", 15, yPosition)
      const totalGeralFormatado = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(totalGeral)
      doc.setTextColor(220, 38, 38)
      doc.text(totalGeralFormatado, 195, yPosition, { align: "right" })

      yPosition += 7
      doc.setTextColor(0, 0, 0)
      doc.text("Custo Total do Veículo:", 15, yPosition)
      doc.setTextColor(37, 99, 235)
      const custoTotalFormatado = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(custoTotal)
      doc.text(custoTotalFormatado, 195, yPosition, { align: "right" })

      // Rodapé
      const dataEmissao = new Date().toLocaleDateString("pt-BR")
      doc.setFontSize(8)
      doc.setFont("helvetica", "normal")
      doc.setTextColor(100, 100, 100)
      doc.text(`Relatório emitido em ${dataEmissao}`, 105, 285, { align: "center" })

      const pdfBlob = doc.output("blob")
      const url = URL.createObjectURL(pdfBlob)
      setPdfUrl(url)
      setOpen(true)

      toast({
        title: "PDF gerado com sucesso",
        description: "Visualize, baixe ou imprima o relatório.",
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

  function baixarPDF() {
    if (!pdfUrl) return
    const nomeArquivo = `gastos_${veiculo.marca}_${veiculo.modelo}_${veiculo.placa}.pdf`
      .replace(/\s+/g, "_")
      .toLowerCase()

    const link = document.createElement("a")
    link.href = pdfUrl
    link.download = nomeArquivo
    link.click()

    toast({
      title: "PDF baixado",
      description: "O arquivo foi salvo no seu computador.",
    })
  }

  function imprimirPDF() {
    if (!pdfUrl) return
    const iframe = document.createElement("iframe")
    iframe.style.display = "none"
    iframe.src = pdfUrl
    document.body.appendChild(iframe)

    iframe.onload = () => {
      iframe.contentWindow?.print()
      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 100)
    }
  }

  return (
    <>
      <Button onClick={gerarPDF} variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
        <FileText className="h-4 w-4 mr-2" />
        Exportar PDF
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl h-[90vh]">
          <DialogHeader>
            <DialogTitle>
              Relatório de Gastos - {veiculo.marca} {veiculo.modelo}
            </DialogTitle>
            <DialogDescription>Visualize, baixe ou imprima o relatório de gastos do veículo</DialogDescription>
          </DialogHeader>

          <div className="flex-1 border rounded-lg overflow-hidden">
            {pdfUrl && <iframe src={pdfUrl} className="w-full h-[calc(90vh-180px)]" title="Preview do PDF" />}
          </div>

          <div className="flex gap-3 justify-end">
            <Button onClick={imprimirPDF} variant="outline">
              <Printer className="h-4 w-4 mr-2" />
              Imprimir
            </Button>
            <Button onClick={baixarPDF} className="bg-blue-500 hover:bg-blue-600">
              <Download className="h-4 w-4 mr-2" />
              Baixar PDF
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
