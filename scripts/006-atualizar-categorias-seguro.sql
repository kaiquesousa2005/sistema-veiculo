-- Atualizar categorias de forma segura sem deletar as existentes
-- Este script atualiza as categorias existentes e adiciona as novas

-- Atualizar categorias existentes (se houver)
UPDATE categorias_gastos SET nome = 'Pintura', cor = '#8b5cf6' WHERE nome = 'Manutenção';
UPDATE categorias_gastos SET nome = 'Peças', cor = '#ef4444' WHERE nome = 'Peças';
UPDATE categorias_gastos SET nome = 'Mecanico', cor = '#f59e0b' WHERE nome LIKE '%Mec%';

-- Inserir apenas as categorias que não existem
INSERT INTO categorias_gastos (nome, cor)
SELECT 'Pintura', '#8b5cf6'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Pintura');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Documentação', '#10b981'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Documentação');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Acessorios', '#14b8a6'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Acessorios');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Peças', '#ef4444'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Peças');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Mecanico', '#f59e0b'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Mecanico');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Polimento', '#3b82f6'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Polimento');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Bancos', '#ec4899'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Bancos');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Pneus', '#6366f1'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Pneus');

INSERT INTO categorias_gastos (nome, cor)
SELECT 'Outros', '#6b7280'
WHERE NOT EXISTS (SELECT 1 FROM categorias_gastos WHERE nome = 'Outros');
