-- Recriar a tabela de categorias de gastos com as categorias corretas
CREATE TABLE IF NOT EXISTS categorias_gastos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  cor VARCHAR(7) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir as categorias corretas
INSERT INTO categorias_gastos (nome, cor) VALUES
  ('Pintura', '#3b82f6'),
  ('Documentação', '#8b5cf6'),
  ('Acessorios', '#06b6d4'),
  ('Peças', '#ef4444'),
  ('Mecanico', '#f59e0b'),
  ('Polimento', '#10b981'),
  ('Bancos', '#ec4899'),
  ('Pneus', '#6366f1'),
  ('Outros', '#64748b')
ON CONFLICT (nome) DO NOTHING;
