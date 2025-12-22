import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface CardEstatisticaProps {
  titulo: string
  valor: string
  descricao?: string
  icone: LucideIcon
  cor?: string
  destaque?: boolean
}

export function CardEstatistica({
  titulo,
  valor,
  descricao,
  icone: Icone,
  cor = "primary",
  destaque,
}: CardEstatisticaProps) {
  const estilos = {
    "green-600": {
      texto: "text-green-600",
      fundo: "bg-green-600/10",
      icone: "text-green-600",
    },
    "red-600": {
      texto: "text-red-600",
      fundo: "bg-red-600/10",
      icone: "text-red-600",
    },
    primary: {
      texto: "text-primary",
      fundo: "bg-primary/10",
      icone: "text-primary",
    },
  }

  const estilo = estilos[cor as keyof typeof estilos] || estilos.primary

  return (
    <Card className={destaque ? "border-2 border-primary" : ""}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
            <p className={`text-2xl font-bold ${estilo.texto}`}>{valor}</p>
            {descricao && <p className="text-xs text-muted-foreground">{descricao}</p>}
          </div>
          <div className={`p-3 rounded-full ${estilo.fundo}`}>
            <Icone className={`h-6 w-6 ${estilo.icone}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
