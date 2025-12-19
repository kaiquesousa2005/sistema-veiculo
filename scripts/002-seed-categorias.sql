-- Inserir categorias padrão de gastos
INSERT INTO categorias_gastos (nome, cor) VALUES
  ('Mecânica', '#ef4444'),
  ('Elétrica', '#f59e0b'),
  ('Funilaria', '#3b82f6'),
  ('Pintura', '#8b5cf6'),
  ('Documentação', '#10b981'),
  ('Pneus', '#6366f1'),
  ('Acessórios', '#ec4899'),
  ('Limpeza', '#14b8a6'),
  ('Outros', '#6b7280')
ON CONFLICT (nome) DO NOTHING;
