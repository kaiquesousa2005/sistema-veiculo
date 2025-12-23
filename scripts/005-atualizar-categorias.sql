-- Limpar categorias antigas e adicionar as novas
DELETE FROM categorias_gastos;

-- Adicionando nova categoria "Acessorios" na lista
-- Inserir novas categorias conforme solicitado
INSERT INTO categorias_gastos (nome, cor) VALUES
  ('Pintura', '#8b5cf6'),
  ('Documentação', '#10b981'),
  ('Acessorios', '#14b8a6'),
  ('Peças', '#ef4444'),
  ('Mecanico', '#f59e0b'),
  ('Polimento', '#3b82f6'),
  ('Bancos', '#ec4899'),
  ('Pneus', '#6366f1'),
  ('Outros', '#6b7280');
