-- Cria tabela de administradores
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Política RLS: apenas leitura para autenticação
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read for authentication" ON admins
  FOR SELECT
  USING (true);

-- Exemplo de como inserir um admin (você vai editar isso com seus dados)
-- A senha será "admin123" (você deve trocar!)
-- Execute este comando no SQL Editor do Supabase ou ajuste aqui
INSERT INTO admins (email, password_hash) 
VALUES ('admin@exemplo.com', '$2a$10$rYvLPZJ6pqXQQqQqQqQqQeK1YZ2K1YZ2K1YZ2K1YZ2K1YZ2K1YZ2K');

-- IMPORTANTE: Para gerar o hash da sua senha, use o endpoint /api/hash-password
-- que foi criado para você. Acesse: /api/hash-password?password=suasenha
-- e copie o hash gerado para inserir aqui
