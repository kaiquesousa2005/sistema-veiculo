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
  const corTexto = cor === "green-600" ? "text-green-600" : cor === "red-600" ? "text-red-600" : "text-primary"
  const corFundo = cor === "green-600" ? "bg-green-600/10" : cor === "red-600" ? "bg-red-600/10" : "bg-primary/10"
  const corIcone = cor === "green-600" ? "text-green-600" : cor === "red-600" ? "text-red-600" : "text-primary"

  return (
    <Card className={destaque ? "border-2 border-primary" : ""}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
            <p className={`text-2xl font-bold ${corTexto}`}>{valor}</p>
            {descricao && <p className="text-xs text-muted-foreground">{descricao}</p>}
          </div>
          <div className={`p-3 rounded-full ${corFundo}`}>
            <Icone className={`h-6 w-6 ${corIcone}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
