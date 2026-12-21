import { useEffect, useState } from "react";
import {
  Headset,
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  LogOut,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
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

  async function carregarChamados() {
    try {
      setErro("");
      const dados = await listarChamados();

      const meusChamados =
        tipoUsuario === "ADMIN" || tipoUsuario === "TECNICO"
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
      await atualizarStatus(id, status);
      await carregarChamados();
    } catch {
      setErro("Não foi possível atualizar o chamado.");
    }
  }

  const total = chamados.length;

  const andamento = chamados.filter(
    (chamado) => chamado.status === "EM_ANDAMENTO"
  ).length;

  const concluidos = chamados.filter(
    (chamado) => chamado.status === "CONCLUIDO"
  ).length;

  function nomeStatus(status: string) {
    const nomes: Record<string, string> = {
      ABERTO: "Aberto",
      EM_ANDAMENTO: "Em andamento",
      CONCLUIDO: "Concluído",
    };

    return nomes[status] || status;
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="hidden w-64 flex-col bg-slate-950 p-6 text-white md:flex">
        <div className="flex items-center gap-3 text-xl font-bold">
          <Headset size={30} />
          HelpDesk
        </div>

        <p className="mt-2 text-xs text-slate-400">CAMPUS</p>

        <nav className="mt-12 space-y-3">
          <div className="flex items-center gap-3 rounded-lg bg-blue-700 p-3">
            <LayoutDashboard size={19} />
            Visão geral
          </div>

          <button
            onClick={onNovoChamado}
            className="flex w-full items-center gap-3 rounded-lg p-3 text-slate-300 hover:bg-slate-800"
          >
            <PlusCircle size={19} />
            Novo chamado
          </button>
        </nav>

        <button
          onClick={onLogout}
          className="mt-auto flex items-center gap-3 p-3 text-slate-300"
        >
          <LogOut size={19} />
          Sair
        </button>
      </aside>

      <main className="min-w-0 flex-1 p-6 md:p-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Visão geral</h1>

            <p className="mt-2 text-slate-500">
              Olá, {nomeUsuario}! Acompanhe seus atendimentos.
            </p>
          </div>

          <button
            onClick={onNovoChamado}
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
          >
            + Novo chamado
          </button>
        </header>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex justify-between">
              <p className="text-slate-500">Total de chamados</p>
              <ClipboardList className="text-blue-700" />
            </div>
            <h2 className="mt-5 text-4xl font-bold">{total}</h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex justify-between">
              <p className="text-slate-500">Em andamento</p>
              <Clock className="text-orange-500" />
            </div>
            <h2 className="mt-5 text-4xl font-bold">{andamento}</h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex justify-between">
              <p className="text-slate-500">Concluídos</p>
              <CheckCircle className="text-green-600" />
            </div>
            <h2 className="mt-5 text-4xl font-bold">{concluidos}</h2>
          </div>
        </section>

        <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Chamados recentes</h2>

            <button
              onClick={carregarChamados}
              className="text-blue-700"
              title="Atualizar lista"
            >
              <RefreshCw size={19} />
            </button>
          </div>

          {erro && (
            <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {erro}
            </p>
          )}

          {carregando ? (
            <p className="py-12 text-center text-slate-500">
              Carregando chamados...
            </p>
          ) : chamados.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center">
              <AlertCircle size={45} className="text-slate-300" />
              <p className="mt-4 font-semibold">
                Nenhum chamado encontrado
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Seus chamados aparecerão aqui.
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {chamados.map((chamado) => (
                <article
                  key={chamado.id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="font-bold">{chamado.titulo}</h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {chamado.categoria} · {chamado.prioridade}
                      </p>
                    </div>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
                      {nomeStatus(chamado.status)}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">
                    {chamado.descricao}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400">
                      Solicitante: {chamado.usuario?.nome || "Usuário"}
                    </p>

                    {(tipoUsuario === "ADMIN" ||
                      tipoUsuario === "TECNICO") && (
                      <select
                        value={chamado.status}
                        onChange={(e) =>
                          mudarStatus(chamado.id, e.target.value)
                        }
                        className="rounded-lg border p-2 text-sm"
                      >
                        <option value="ABERTO">Aberto</option>
                        <option value="EM_ANDAMENTO">Em andamento</option>
                        <option value="CONCLUIDO">Concluído</option>
                      </select>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}