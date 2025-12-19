"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Check, Trash2, RotateCcw } from "lucide-react"
import { marcarNotificacaoLida, limparNotificacoesLidas } from "@/app/actions/notificacoes"
import { useToast } from "@/hooks/use-toast"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Notificacao {
  id: number
  tipo: string
  mensagem: string
  veiculo_id: number | null
  lida: boolean
  created_at: string
  marca?: string
  modelo?: string
  placa?: string
}

interface PainelNotificacoesProps {
  notificacoes: Notificacao[]
}

export function PainelNotificacoes({ notificacoes }: PainelNotificacoesProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const naoLidas = notificacoes.filter((n) => !n.lida).length

  async function handleMarcarLida(id: number) {
    const result = await marcarNotificacaoLida(id)
    if (!result.success) {
      toast({
        title: "Erro",
        description: "Não foi possível marcar a notificação como lida",
        variant: "destructive",
      })
    }
  }

  async function handleLimpar() {
    setLoading(true)
    const result = await limparNotificacoesLidas()
    if (result.success) {
      toast({
        title: "Notificações limpas",
        description: "Todas as notificações lidas foram removidas",
      })
    } else {
      toast({
        title: "Erro",
        description: "Não foi possível limpar as notificações",
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  return (
    <Card className="border-accent/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell className="h-5 w-5 text-accent" />
              {naoLidas > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
                  {naoLidas}
                </span>
              )}
            </div>
            <div>
              <CardTitle>Notificações</CardTitle>
              <CardDescription>Histórico de restaurações</CardDescription>
            </div>
          </div>
          {notificacoes.some((n) => n.lida) && (
            <Button size="sm" variant="outline" onClick={handleLimpar} disabled={loading}>
              <Trash2 className="h-4 w-4 mr-2" />
              Limpar Lidas
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {notificacoes.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Bell className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>Nenhuma notificação ainda</p>
          </div>
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {notificacoes.map((notificacao) => (
                <div
                  key={notificacao.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    notificacao.lida ? "bg-muted/30 border-border" : "bg-accent/10 border-accent/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <RotateCcw className="h-4 w-4 text-accent" />
                        <Badge variant={notificacao.lida ? "secondary" : "default"} className="text-xs">
                          Restauração
                        </Badge>
                        {!notificacao.lida && (
                          <Badge variant="destructive" className="text-xs">
                            Nova
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm">{notificacao.mensagem}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(notificacao.created_at).toLocaleString("pt-BR")}
                      </p>
                    </div>
                    {!notificacao.lida && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleMarcarLida(notificacao.id)}
                        className="shrink-0"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  )
}
