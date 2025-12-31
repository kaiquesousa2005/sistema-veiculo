"use client"

import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { fazerLogoutAction } from "@/app/actions/auth"
import { useToast } from "@/hooks/use-toast"

export function BotaoLogout() {
  const { toast } = useToast()

  async function handleLogout() {
    try {
      await fazerLogoutAction()
      toast({
        title: "Logout realizado",
        description: "Até logo!",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao fazer logout",
        variant: "destructive",
      })
    }
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleLogout} className="hover:bg-destructive/10">
      <LogOut className="h-4 w-4 mr-2" />
      Sair
    </Button>
  )
}
