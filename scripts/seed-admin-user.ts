// Script para criar o usuário admin com senha hasheada
// Execute este script uma vez para criar o usuário no banco de dados

import { neon } from "@neondatabase/serverless"
import * as bcrypt from "bcryptjs"

const sql = neon(process.env.DATABASE_URL!)

async function seedAdminUser() {
  const email = "kaique.freire@hotmail.com"
  const senha = "Kaka1020*"

  // Gerar hash da senha com bcrypt (custo 12)
  const senhaHash = await bcrypt.hash(senha, 12)

  // Verificar se o usuário já existe
  const usuarioExistente = await sql`
    SELECT id FROM usuarios WHERE email = ${email}
  `

  if (usuarioExistente.length > 0) {
    console.log("Usuário admin já existe")
    return
  }

  // Inserir usuário com senha hasheada
  await sql`
    INSERT INTO usuarios (email, senha_hash, nome)
    VALUES (${email}, ${senhaHash}, 'Administrador')
  `

  console.log("Usuário admin criado com sucesso!")
}

seedAdminUser()
