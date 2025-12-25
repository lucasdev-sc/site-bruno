-- Atualizar tabela para usar blob URLs ao invés de links externos
ALTER TABLE processes 
  DROP COLUMN IF EXISTS image_url,
  DROP COLUMN IF EXISTS pdf_url,
  ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL,
  ADD COLUMN IF NOT EXISTS pdf_url TEXT NOT NULL;
