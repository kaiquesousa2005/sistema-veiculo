import bcrypt from "bcryptjs"

const senha = "Kaka1020*"
const salt = bcrypt.genSaltSync(12)
const hash = bcrypt.hashSync(senha, salt)

console.log("Hash gerado para a senha:", hash)

// Teste para verificar
const isValid = bcrypt.compareSync(senha, hash)
console.log("Verificação do hash:", isValid)
