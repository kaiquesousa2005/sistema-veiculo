import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const sessionToken = request.cookies.get("session_token")
  const isLoginPage = request.nextUrl.pathname === "/login"
  const isSetupRoute = request.nextUrl.pathname === "/api/setup-admin"

  // Permitir setup route sem autenticação
  if (isSetupRoute) {
    return NextResponse.next()
  }

  // Se não está autenticado e não está na página de login, redirecionar
  if (!sessionToken && !isLoginPage) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Se está autenticado e está na página de login, redirecionar para home
  if (sessionToken && isLoginPage) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.svg$).*)"],
}
