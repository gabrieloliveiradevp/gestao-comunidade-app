export type NivelAcesso = 'admin' | 'membro' | 'restrito';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo_funcao?: string;
  nivel_acesso: NivelAcesso;
}

export interface Escala {
  id: string;
  data: string;
  usuario_id?: string;
  funcao: string;
  observacoes?: string;
}

export interface Aviso {
  id: string;
  titulo: string;
  conteudo: string;
  data_publicacao: string;
  prioridade: 'baixa' | 'media' | 'alta';
}

export interface Documento {
  id: string;
  titulo: string;
  link_arquivo: string;
  categoria?: string;
  visivel_para: NivelAcesso;
}

export interface Evento {
  id: string;
  titulo: string;
  data_inicio: string;
  data_fim: string;
  descricao?: string;
  local?: string;
}

export interface PrestacaoContas {
  id: string;
  mes_referencia: string;
  descricao: string;
  valor_receita: number;
  valor_despesa: number;
  link_relatorio_pdf?: string;
}

export interface FAQ {
  id: string;
  pergunta: string;
  resposta: string;
  categoria?: string;
}