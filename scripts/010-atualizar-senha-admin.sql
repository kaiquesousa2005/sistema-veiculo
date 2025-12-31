-- Atualizar senha do usuário admin
-- Email: kaique.freire@hotmail.com
-- Senha: Kaka1020*
-- Hash bcrypt correto gerado com custo 12

UPDATE usuarios 
SET senha_hash = '$2a$12$1mK5vVXqGy.6LO8pMQrfXOqZ6Y3rYxR8nQj.gKZsD4WJXE9O/2LbO'
WHERE email = 'kaique.freire@hotmail.com';
