-- 1. Criar a tabela de perfis de usuarios se ela nao existir
CREATE TABLE IF NOT EXISTS public.usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Conceder permissoes de leitura e insercao
GRANT ALL ON TABLE public.usuarios TO anon, authenticated;

-- 3. Desativar o RLS para desenvolvimento local
ALTER TABLE public.usuarios DISABLE ROW LEVEL SECURITY;