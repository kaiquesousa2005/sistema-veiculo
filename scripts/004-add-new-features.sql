-- Criar tabela de caixa/financeiro
CREATE TABLE IF NOT EXISTS caixa (
  id SERIAL PRIMARY KEY,
  saldo DECIMAL(10, 2) NOT NULL DEFAULT 0,
  ultima_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir registro inicial de caixa
INSERT INTO caixa (saldo) VALUES (0) ON CONFLICT DO NOTHING;

-- Criar tabela de notificações
CREATE TABLE IF NOT EXISTS notificacoes (
  id SERIAL PRIMARY KEY,
  tipo VARCHAR(50) NOT NULL,
  mensagem TEXT NOT NULL,
  veiculo_id INTEGER REFERENCES veiculos(id),
  lida BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Adicionar coluna para veículo de entrada
ALTER TABLE veiculos 
ADD COLUMN IF NOT EXISTS veiculo_entrada_id INTEGER REFERENCES veiculos(id),
ADD COLUMN IF NOT EXISTS valor_entrada DECIMAL(10, 2);

-- Criar índice para melhor performance
CREATE INDEX IF NOT EXISTS idx_notificacoes_lida ON notificacoes(lida);
CREATE INDEX IF NOT EXISTS idx_notificacoes_created_at ON notificacoes(created_at DESC);
