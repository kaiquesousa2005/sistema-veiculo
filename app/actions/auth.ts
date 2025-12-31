"use server"

import { fazerLogin, fazerLogout } from "@/lib/auth"
import { redirect } from "next/navigation"

export async function fazerLoginAction(email: string, senha: string) {
  return await fazerLogin(email, senha)
}

export async function fazerLogoutAction() {
  await fazerLogout()
  redirect("/login")
}
