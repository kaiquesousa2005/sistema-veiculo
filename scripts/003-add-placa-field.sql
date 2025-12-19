-- Adiciona coluna de placa na tabela veiculos
ALTER TABLE veiculos ADD COLUMN IF NOT EXISTS placa VARCHAR(10) UNIQUE;

-- Cria índice para busca rápida por placa
CREATE INDEX IF NOT EXISTS idx_veiculos_placa ON veiculos(placa);

-- Adiciona comentário para documentação
COMMENT ON COLUMN veiculos.placa IS 'Placa do veículo para evitar duplicidade de cadastros';
