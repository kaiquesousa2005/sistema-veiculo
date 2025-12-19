-- Tabela de veículos
CREATE TABLE IF NOT EXISTS veiculos (
  id SERIAL PRIMARY KEY,
  tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('carro', 'moto')),
  marca VARCHAR(100) NOT NULL,
  modelo VARCHAR(100) NOT NULL,
  versao VARCHAR(100),
  ano_fabricacao INTEGER NOT NULL,
  ano_modelo INTEGER NOT NULL,
  valor_compra DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'vendido')),
  valor_venda DECIMAL(10, 2),
  data_compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  data_venda TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de categorias de gastos
CREATE TABLE IF NOT EXISTS categorias_gastos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  cor VARCHAR(7) DEFAULT '#6366f1',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de gastos
CREATE TABLE IF NOT EXISTS gastos (
  id SERIAL PRIMARY KEY,
  veiculo_id INTEGER NOT NULL REFERENCES veiculos(id) ON DELETE CASCADE,
  categoria_id INTEGER NOT NULL REFERENCES categorias_gastos(id),
  descricao TEXT NOT NULL,
  valor DECIMAL(10, 2) NOT NULL,
  data_gasto DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_veiculos_status ON veiculos(status);
CREATE INDEX IF NOT EXISTS idx_gastos_veiculo ON gastos(veiculo_id);
CREATE INDEX IF NOT EXISTS idx_gastos_categoria ON gastos(categoria_id);
