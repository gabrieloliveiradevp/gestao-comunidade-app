-- Desativa o RLS em todas as tabelas para garantir acesso total de leitura no ambiente local
ALTER TABLE avisos DISABLE ROW LEVEL SECURITY;
ALTER TABLE eventos DISABLE ROW LEVEL SECURITY;
ALTER TABLE faq DISABLE ROW LEVEL SECURITY;
ALTER TABLE escala DISABLE ROW LEVEL SECURITY;