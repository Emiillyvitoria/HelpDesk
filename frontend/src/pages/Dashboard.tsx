
import { useEffect, useMemo, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

import {
  Search,
  Ticket,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Eye,
  X,
} from "lucide-react";

import {
  listarChamados,
  atualizarStatus,
  type Chamado,
} from "../services/chamados";

interface DashboardProps {
  onLogout: () => void;
  onNovoChamado: () => void;
  usuarioId: number;
  nomeUsuario: string;
  tipoUsuario: string;
}

export default function Dashboard({
  onLogout,
  onNovoChamado,
  usuarioId,
  nomeUsuario,
  tipoUsuario,
}: DashboardProps) {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroPrioridade, setFiltroPrioridade] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");

  const [chamadoSelecionado, setChamadoSelecionado] =
    useState<Chamado | null>(null);

  const [atualizandoId, setAtualizandoId] = useState<number | null>(null);

  const ehAtendente =
    tipoUsuario === "ADMIN" || tipoUsuario === "TECNICO";

  async function carregarChamados() {
    try {
      setErro("");
      setCarregando(true);

      const dados = await listarChamados();

      const meusChamados = ehAtendente
        ? dados
        : dados.filter((chamado) => chamado.usuarioId === usuarioId);

      setChamados(meusChamados);
    } catch {
      setErro("Não foi possível carregar os chamados.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarChamados();
  }, []);

  async function mudarStatus(id: number, status: string) {
    try {
      setAtualizandoId(id);
      setErro("");

      await atualizarStatus(id, status);

      await carregarChamados();

      setChamadoSelecionado((atual) =>
        atual?.id === id ? { ...atual, status } : atual
      );
    } catch {
      setErro("Não foi possível atualizar o chamado.");
    } finally {
      setAtualizandoId(null);
    }
  }

  const total = chamados.length;

  const abertos = chamados.filter(
    (chamado) => chamado.status === "ABERTO"
  ).length;

  const emAndamento = chamados.filter(
    (chamado) => chamado.status === "EM_ANDAMENTO"
  ).length;

  const concluidos = chamados.filter(
    (chamado) => chamado.status === "CONCLUIDO"
  ).length;

  const chamadosFiltrados = useMemo(() => {
    return chamados.filter((chamado) => {
      const termo = busca.toLowerCase();

      const correspondeBusca =
        chamado.titulo.toLowerCase().includes(termo) ||
        chamado.descricao.toLowerCase().includes(termo) ||
        (chamado.usuario?.nome ?? "").toLowerCase().includes(termo);

      const correspondeStatus =
        filtroStatus === "" || chamado.status === filtroStatus;

      const correspondePrioridade =
        filtroPrioridade === "" ||
        chamado.prioridade === filtroPrioridade;

      const correspondeCategoria =
        filtroCategoria === "" ||
        chamado.categoria === filtroCategoria;

      return (
        correspondeBusca &&
        correspondeStatus &&
        correspondePrioridade &&
        correspondeCategoria
      );
    });
  }, [
    chamados,
    busca,
    filtroStatus,
    filtroPrioridade,
    filtroCategoria,
  ]);

  function limparFiltros() {
    setBusca("");
    setFiltroStatus("");
    setFiltroPrioridade("");
    setFiltroCategoria("");
  }

  return (
    <div className="min-h-screen bg-[#F8F6FC] md:flex">
      <Sidebar
        nomeUsuario={nomeUsuario}
        tipoUsuario={tipoUsuario}
        onNovoChamado={onNovoChamado}
        onLogout={onLogout}
      />

      <div className="min-w-0 flex-1">
        <Header nomeUsuario={nomeUsuario} />

        <main className="mx-auto max-w-7xl space-y-6 p-5 md:p-8">

          {/* Título */}
          <div>
            <h1 className="text-3xl font-bold text-[#211536]">
              Dashboard
            </h1>

            <p className="mt-1 text-slate-500">
              Acompanhe e gerencie os atendimentos do campus.
            </p>
          </div>

          {/* Indicadores */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              titulo="Total de chamados"
              valor={total}
              descricao="Chamados registrados"
              Icone={Ticket}
            />

            <StatCard
              titulo="Abertos"
              valor={abertos}
              descricao="Aguardando atendimento"
              Icone={AlertCircle}
            />

            <StatCard
              titulo="Em andamento"
              valor={emAndamento}
              descricao="Em atendimento"
              Icone={Clock}
            />

            <StatCard
              titulo="Concluídos"
              valor={concluidos}
              descricao="Atendimentos finalizados"
              Icone={CheckCircle}
            />
          </section>

          {/* Pesquisa e filtros */}
          <section className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-[#211536]">
                Gerenciar chamados
              </h2>

              <p className="text-sm text-slate-500">
                Pesquise e filtre os atendimentos registrados.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="relative md:col-span-2">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={19}
                />

                <input
                  type="text"
                  placeholder="Pesquisar chamado..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                className="rounded-xl border border-slate-200 p-3 outline-none focus:border-purple-500"
              >
                <option value="">Todos os status</option>
                <option value="ABERTO">Aberto</option>
                <option value="EM_ANDAMENTO">Em andamento</option>
                <option value="CONCLUIDO">Concluído</option>
              </select>

              <select
                value={filtroPrioridade}
                onChange={(e) => setFiltroPrioridade(e.target.value)}
                className="rounded-xl border border-slate-200 p-3 outline-none focus:border-purple-500"
              >
                <option value="">Todas as prioridades</option>
                <option value="BAIXA">Baixa</option>
                <option value="MEDIA">Média</option>
                <option value="ALTA">Alta</option>
              </select>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="rounded-xl border border-slate-200 p-3 outline-none focus:border-purple-500"
              >
                <option value="">Todas as categorias</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Internet">Internet</option>
                <option value="Impressora">Impressora</option>
                <option value="Outro">Outro</option>
              </select>

              <button
                onClick={limparFiltros}
                className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
              >
                <X size={16} />
                Limpar filtros
              </button>
            </div>
          </section>

          {/* Tabela */}
          <section className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100 p-5">
              <div>
                <h2 className="font-bold text-[#211536]">
                  Chamados registrados
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {chamadosFiltrados.length} chamado(s) encontrado(s)
                </p>
              </div>

              <button
                onClick={carregarChamados}
                className="flex items-center gap-2 rounded-xl border border-purple-200 px-4 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
              >
                <RefreshCw size={16} />
                Atualizar
              </button>
            </div>

            {erro && (
              <div className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                {erro}
              </div>
            )}

            {carregando ? (
              <div className="p-10 text-center text-slate-500">
                Carregando chamados...
              </div>
            ) : chamadosFiltrados.length === 0 ? (
              <div className="p-10 text-center">
                <Ticket
                  size={40}
                  className="mx-auto mb-3 text-purple-300"
                />

                <p className="font-semibold text-[#211536]">
                  Nenhum chamado encontrado
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Tente alterar os filtros ou realizar uma nova pesquisa.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <thead className="bg-purple-50 text-slate-600">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Chamado</th>
                      <th className="px-5 py-4 font-semibold">Solicitante</th>
                      <th className="px-5 py-4 font-semibold">Categoria</th>
                      <th className="px-5 py-4 font-semibold">Prioridade</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-center font-semibold">
                        Ações
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {chamadosFiltrados.map((chamado) => (
                      <tr
                        key={chamado.id}
                        className="transition hover:bg-purple-50/50"
                      >
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#211536]">
                            {chamado.titulo}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            #{chamado.id}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {chamado.usuario?.nome ?? "Não informado"}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {chamado.categoria}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              chamado.prioridade === "ALTA"
                                ? "bg-red-100 text-red-700"
                                : chamado.prioridade === "MEDIA"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-green-100 text-green-700"
                            }`}
                          >
                            {chamado.prioridade === "MEDIA"
                              ? "Média"
                              : chamado.prioridade === "ALTA"
                                ? "Alta"
                                : "Baixa"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={chamado.status} />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => setChamadoSelecionado(chamado)}
                              title="Ver detalhes"
                              className="rounded-lg p-2 text-purple-700 transition hover:bg-purple-100"
                            >
                              <Eye size={18} />
                            </button>

                            {ehAtendente && (
                              <select
                                value={chamado.status}
                                disabled={atualizandoId === chamado.id}
                                onChange={(e) =>
                                  mudarStatus(chamado.id, e.target.value)
                                }
                                className="max-w-36 rounded-lg border border-purple-200 p-2 text-xs outline-none focus:border-purple-500"
                              >
                                <option value="ABERTO">Aberto</option>
                                <option value="EM_ANDAMENTO">
                                  Em andamento
                                </option>
                                <option value="CONCLUIDO">Concluído</option>
                              </select>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Modal de detalhes */}
          {chamadoSelecionado && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#211536]/50 p-4"
              onClick={() => setChamadoSelecionado(null)}
            >
              <div
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                      Detalhes do chamado #{chamadoSelecionado.id}
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-[#211536]">
                      {chamadoSelecionado.titulo}
                    </h2>
                  </div>

                  <button
                    onClick={() => setChamadoSelecionado(null)}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-purple-50 hover:text-purple-700"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      DESCRIÇÃO
                    </p>

                    <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                      {chamadoSelecionado.descricao}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        SOLICITANTE
                      </p>

                      <p className="mt-1 text-sm text-slate-700">
                        {chamadoSelecionado.usuario?.nome ?? "Não informado"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        CATEGORIA
                      </p>

                      <p className="mt-1 text-sm text-slate-700">
                        {chamadoSelecionado.categoria}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        PRIORIDADE
                      </p>

                      <p className="mt-1 text-sm text-slate-700">
                        {chamadoSelecionado.prioridade}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        STATUS
                      </p>

                      <div className="mt-1">
                        <StatusBadge status={chamadoSelecionado.status} />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setChamadoSelecionado(null)}
                  className="mt-6 w-full rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white transition hover:bg-purple-800"
                >
                  Fechar
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}