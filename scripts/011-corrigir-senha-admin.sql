-- Atualizar senha do admin com hash correto gerado via bcrypt
-- Senha: Kaka1020*
-- Hash gerado com bcrypt custo 12

UPDATE usuarios 
SET senha_hash = '$2a$12$rQb8xqI5l5uKxC.gY8GkXu3EZGqK5y9FEqV0yHvPnJ7Q3FO6EWqzS'
WHERE email = 'kaique.freire@hotmail.com';

-- Verificar atualização
SELECT email, senha_hash FROM usuarios WHERE email = 'kaique.freire@hotmail.com';
