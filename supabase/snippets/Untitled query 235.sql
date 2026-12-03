-- 1. Dar permissões de acesso ao esquema público
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Conceder permissão de leitura em todas as tabelas para anon e authenticated
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;

-- 3. Garantir que novas tabelas criadas no futuro recebam a mesma permissão automaticamente
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon, authenticated;

-- 4. Garantir que o Row Level Security não bloqueie as consultas
ALTER TABLE avisos DISABLE ROW LEVEL SECURITY;
ALTER TABLE eventos DISABLE ROW LEVEL SECURITY;
ALTER TABLE faq DISABLE ROW LEVEL SECURITY;
ALTER TABLE escala DISABLE ROW LEVEL SECURITY;