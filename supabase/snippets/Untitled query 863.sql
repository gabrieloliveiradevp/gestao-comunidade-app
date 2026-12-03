-- Liberar permissões de gravação
GRANT ALL PRIVILEGES ON TABLE avisos, eventos, faq TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Desativar RLS para desenvolvimento local
ALTER TABLE avisos DISABLE ROW LEVEL SECURITY;
ALTER TABLE eventos DISABLE ROW LEVEL SECURITY;
ALTER TABLE faq DISABLE ROW LEVEL SECURITY;