
import api from "./api";

export interface UsuarioChamado {
  id: number;
  nome: string;
  email: string;
}

export interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade: string;
  status: string;
  usuarioId: number;
  criadoEm: string;
  atualizadoEm?: string;
  usuario?: UsuarioChamado;
}

export interface DadosNovoChamado {
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade: string;
  usuarioId: number;
}

export async function listarChamados(): Promise<Chamado[]> {
  const resposta = await api.get<Chamado[]>("/chamados");
  return resposta.data;
}

export async function criarChamado(
  dados: DadosNovoChamado
): Promise<Chamado> {
  const resposta = await api.post<Chamado>("/chamados", dados);
  return resposta.data;
}

export async function atualizarStatus(
  id: number,
  status: string
): Promise<Chamado> {
  const resposta = await api.patch<Chamado>(
    `/chamados/${id}/status`,
    { status }
  );

  return resposta.data;
}
