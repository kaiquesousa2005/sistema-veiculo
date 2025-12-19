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
  const corClasses = {
    primary: {
      text: "text-primary",
      bg: "bg-primary/10",
      icon: "text-primary",
    },
    "green-600": {
      text: "text-green-600",
      bg: "bg-green-600/10",
      icon: "text-green-600",
    },
    "red-600": {
      text: "text-red-600",
      bg: "bg-red-600/10",
      icon: "text-red-600",
    },
  } as const

  const corConfig = corClasses[cor as keyof typeof corClasses] || corClasses.primary

  return (
    <Card className={destaque ? "border-2 border-primary" : ""}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
            <p className={`text-2xl font-bold ${corConfig.text}`}>{valor}</p>
            {descricao && <p className="text-xs text-muted-foreground">{descricao}</p>}
          </div>
          <div className={`p-3 rounded-full ${corConfig.bg}`}>
            <Icone className={`h-6 w-6 ${corConfig.icon}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
