-- Criar tabela de usuários com senha hasheada
CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  senha_hash TEXT NOT NULL,
  nome VARCHAR(255),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir usuário administrador com senha hasheada usando bcrypt
-- A senha será hasheada pela aplicação antes de ser inserida
-- Este é apenas um placeholder, o hash real será gerado pelo script de seed
