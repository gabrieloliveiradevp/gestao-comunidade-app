# Gestão de Comunidade App

Aplicação multiplataforma (Web e Mobile) desenvolvida para centralizar a comunicação, organização de escalas de trabalho, calendário de eventos, quadro de avisos e perguntas frequentes (FAQ) da comunidade Vale do Amanhecer de Grajaú-MA.

> **Projeto Acadêmico** — Desenvolvido como trabalho prático de desenvolvimento de sistemas, aplicando todo conhecimento adquirido em sala de Aula via AVA.

---

## Objetivos do Sistema

**Centralização de Informações:** Reunir em uma única interface responsiva as informações essenciais para os membros e colaboradores (escalas, eventos, avisos e dúvidas frequentes).
**Gestão Dinâmica (CRUD):** Permitir a leitura em tempo real e o gerenciamento de registros diretamente integrados ao banco de dados.
**Multiplataforma:** Garantir compatibilidade nativa para Android, iOS e navegadores Web a partir de uma única base de código.

---

## Tecnológica

* **Linguagem:** TypeScript
* **Framework Front-end / Mobile:** React Native com Expo (Expo Router para roteamento baseado em arquivos)
* **Backend as a Service (BaaS) & Banco de Dados:** Supabase (PostgreSQL)
* **Ambiente de Desenvolvimento Local:** Docker / Docker Compose (instância local do Supabase)
* **Controle de Versão:** Git e GitHub

---

## COMO EXECUTAR PROJETO LOCALMENTE NA SUA MÁQUINA

Pré-requisitos
Node.js (v18 ou superior)

Gerenciador de pacotes npm ou yarn

Docker e Supabase CLI (caso execute o banco localmente) ou um projeto ativo no Supabase Cloud

Passo a passo

Clone o repositório:

```bash
git clone [https://github.com/gabrieloliveiradevp/gestao-comunidade-app.git](https://github.com/gabrieloliveiradevp/gestao-comunidade-app.git)
cd gestao-comunidade-app
```
Instale as dependências:

```bash
npm install
```
Configure a conexão com o Supabase:
Verifique o arquivo src/services/supabase.ts e certifique-se de que a SUPABASE_URL e a SUPABASE_ANON_KEY apontam para a sua instância ativa (local via Docker ou nuvem).

Inicie o servidor de desenvolvimento:

```bash
npx expo start
```
Pressione w no terminal para abrir a versão Web no navegador.


Escaneie o QR Code com o aplicativo Expo Go para testar em dispositivo Android/iOS



## ORGANIZAÇÃO DO PROJETO

```text
├── app/                  # Telas e rotas da aplicação (Expo Router)
│   └── (tabs)/           # Navegação principal por abas (Escalas, Eventos, Avisos, FAQ, etc.)
├── src/
│   ├── services/         # Configuração e cliente de conexão com o Supabase
│   └── types/            # Interfaces e tipagens TypeScript das entidades do sistema
├── assets/               # Imagens, ícones e recursos estáticos
├── supabase/             # Configurações e migrações do ambiente Supabase
├── app.json              # Configurações do Expo
├── package.json          # Dependências e scripts do projeto
└── tsconfig.json         # Configurações do compilador TypeScript



Arquitetura de Dados e Segurança

A persistência é estruturada sobre PostgreSQL via Supabase, organizada nas seguintes entidades principais:

escala: Gerenciamento de funções, datas e observações das escalas de trabalho.

eventos: Programação de atividades com título, descrição, data de início e local.

avisos: Comunicados gerais direcionados aos membros.

faq: Base de conhecimento com perguntas e respostas expansíveis.

Segurança e Controle de Acesso

Row Level Security (RLS): Políticas configuradas no PostgreSQL para controlar permissões de leitura (SELECT), inserção (INSERT) e exclusão (DELETE) por tabela.


Autor
Gabriel Oliveira

Estudante de Análise e Desenvolvimento de Sistemas

GitHub: @gabrieloliveiradevp