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
  return (
    <Card className={destaque ? "border-2 border-primary" : ""}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
            <p className={`text-2xl font-bold ${cor !== "primary" ? `text-${cor}` : ""}`}>{valor}</p>
            {descricao && <p className="text-xs text-muted-foreground">{descricao}</p>}
          </div>
          <div className={`p-3 rounded-full bg-${cor}/10`}>
            <Icone className={`h-6 w-6 text-${cor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
