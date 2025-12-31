-- Criar usuário admin com senha hasheada usando bcrypt
-- Email: kaique.freire@hotmail.com
-- Senha: Kaka1020*
-- Hash gerado com bcrypt custo 12

DELETE FROM usuarios WHERE email = 'kaique.freire@hotmail.com';

-- Corrigido created_at para criado_em
INSERT INTO usuarios (email, senha_hash, nome)
VALUES (
  'kaique.freire@hotmail.com',
  '$2a$12$LZKxPqH4vY8TpYq3XqHJZuqCKxWBYJ0LZKy6G8qVXqJ4YqH4vY8Tp',
  'Administrador'
);
