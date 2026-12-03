-- 1. Criar as tabelas no banco local
CREATE TABLE IF NOT EXISTS avisos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  conteudo TEXT NOT NULL,
  prioridade TEXT DEFAULT 'normal',
  data_publicacao TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS eventos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT,
  local TEXT,
  data_inicio TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS faq (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pergunta TEXT NOT NULL,
  resposta TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS escala (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  funcao TEXT NOT NULL,
  data DATE NOT NULL,
  observacoes TEXT
);

-- 2. Inserir dados de teste para o app exibir
INSERT INTO avisos (titulo, conteudo, prioridade) 
VALUES ('Boas-vindas!', 'Este é o primeiro aviso carregado do seu banco de dados local no Docker.', 'alta');

INSERT INTO eventos (titulo, descricao, local, data_inicio) 
VALUES ('Reunião de Alinhamento', 'Encontro para apresentação das novas funcionalidades.', 'Auditório Principal', NOW() + INTERVAL '2 days');

INSERT INTO faq (pergunta, resposta) 
VALUES ('Como utilizar o aplicativo?', 'Navegue pelas abas inferiores para visualizar avisos, escalas, eventos e perguntas frequentes.');