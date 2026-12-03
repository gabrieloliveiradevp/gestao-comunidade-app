-- Garantir permissão total de inserção e leitura na tabela de escala para usuários anon e authenticated
GRANT ALL PRIVILEGES ON TABLE escala TO anon, authenticated;

-- Garantir acesso aos sequenciais de ID
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;