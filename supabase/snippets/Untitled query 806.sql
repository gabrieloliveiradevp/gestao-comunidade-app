-- Limpa dados anteriores para evitar duplicatas
TRUNCATE TABLE escala, eventos, faq;

-- 1. Dados para a tela de Escalas (escala.tsx)
INSERT INTO escala (funcao, data, observacoes) VALUES
('Recepção e Acolhimento', CURRENT_DATE + INTERVAL '1 day', 'Chegar com 20 minutos de antecedência.'),
('Equipe de Som e Mídia', CURRENT_DATE + INTERVAL '3 days', 'Testar microfones antes do início.'),
('Organização Geral', CURRENT_DATE + INTERVAL '5 days', 'Verificar disposição das cadeiras.');

-- 2. Dados para a tela de Eventos (eventos.tsx)
INSERT INTO eventos (titulo, descricao, local, data_inicio) VALUES
('Workshop de Tecnologia', 'Treinamento prático sobre desenvolvimento de software.', 'Auditório A', NOW() + INTERVAL '2 days'),
('Encontro Comunitário', 'Reunião geral para alinhamento dos próximos projetos.', 'Sala de Reuniões 2', NOW() + INTERVAL '7 days');

-- 3. Dados para a tela de Perguntas Frequentes (faq.tsx)
INSERT INTO faq (pergunta, resposta) VALUES
('Como visualizar minha escala?', 'Navegue até a aba "Escalas" no menu inferior para checar as datas e funções atribuídas.'),
('Esqueci minha senha de acesso, o que fazer?', 'Solicite a redefinição de acesso ao administrador do sistema ou utilize a tela de login.'),
('Os avisos são atualizados em tempo real?', 'Sim, os avisos são sincronizados diretamente com o banco de dados local.');