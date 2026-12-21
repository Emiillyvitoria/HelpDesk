import api from "./api";

export interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade: string;
  status: string;
  usuarioId: number;
  criadoEm: string;
  usuario?: {
    id: number;
    nome: string;
    email: string;
  };
}

export async function listarChamados() {
  const resposta = await api.get<Chamado[]>("/chamados");
  return resposta.data;
}

export async function criarChamado(dados: {
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade: string;
  usuarioId: number;
}) {
  const resposta = await api.post("/chamados", dados);
  return resposta.data;
}

export async function atualizarStatus(id: number, status: string) {
  const resposta = await api.patch(`/chamados/${id}/status`, {
    status,
  });

  return resposta.data;
}