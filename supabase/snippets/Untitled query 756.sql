-- 1. Apagar todos os avisos cadastrados
TRUNCATE TABLE avisos;

-- 2. Inserir apenas 1 aviso limpo para teste
INSERT INTO avisos (titulo, conteudo, prioridade) 
VALUES ('Boas-vindas!', 'Este é o primeiro aviso carregado do seu banco de dados local no Docker.', 'alta');