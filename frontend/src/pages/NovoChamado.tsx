
import { useState } from "react";
import {
  ArrowLeft,
  Send,
  ClipboardList,
  FileText,
  Tag,
  AlertCircle,
} from "lucide-react";
import { criarChamado } from "../services/chamados";

interface NovoChamadoProps {
  usuarioId: number;
  onVoltar: () => void;
  onSucesso: () => void;
}

export default function NovoChamado({
  usuarioId,
  onVoltar,
  onSucesso,
}: NovoChamadoProps) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("Hardware");
  const [prioridade, setPrioridade] = useState("MEDIA");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviar(event: React.FormEvent) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      await criarChamado({
        titulo,
        descricao,
        categoria,
        prioridade,
        usuarioId,
      });

      alert("Chamado aberto com sucesso!");
      onSucesso();
    } catch (error: any) {
      setErro(error.response?.data?.erro || "Erro ao abrir chamado.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8F6FC] p-5 md:p-10">
      <div className="mx-auto max-w-3xl">

        <button
          onClick={onVoltar}
          className="mb-7 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100"
        >
          <ArrowLeft size={19} />
          Voltar ao painel
        </button>

        <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-100/50">

          <div className="bg-[#211536] p-8 text-white md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600">
              <ClipboardList size={30} />
            </div>

            <p className="text-sm font-semibold uppercase tracking-widest text-purple-300">
              Central de atendimento
            </p>

            <h1 className="mt-2 text-3xl font-bold">
              Novo chamado
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-purple-100/80">
              Descreva o problema que você está enfrentando para que nossa
              equipe possa ajudar.
            </p>
          </div>

          <div className="p-6 md:p-10">
            <form onSubmit={enviar} className="space-y-6">

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <FileText size={17} className="text-purple-600" />
                  Título do problema
                </label>

                <input
                  required
                  maxLength={100}
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex: Computador não liga"
                  className="w-full rounded-xl border border-purple-100 bg-[#FAF9FD] p-3.5 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Descrição do problema
                </label>

                <textarea
                  required
                  maxLength={2000}
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Explique detalhadamente o problema..."
                  rows={5}
                  className="w-full resize-y rounded-xl border border-purple-100 bg-[#FAF9FD] p-3.5 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {descricao.length}/2000 caracteres
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Tag size={17} className="text-purple-600" />
                    Categoria
                  </label>

                  <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    className="w-full rounded-xl border border-purple-100 bg-[#FAF9FD] p-3.5 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                  >
                    <option>Hardware</option>
                    <option>Software</option>
                    <option>Internet</option>
                    <option>Impressora</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <AlertCircle size={17} className="text-purple-600" />
                    Prioridade
                  </label>

                  <select
                    value={prioridade}
                    onChange={(e) => setPrioridade(e.target.value)}
                    className="w-full rounded-xl border border-purple-100 bg-[#FAF9FD] p-3.5 outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                  >
                    <option value="BAIXA">Baixa</option>
                    <option value="MEDIA">Média</option>
                    <option value="ALTA">Alta</option>
                  </select>
                </div>
              </div>

              {erro && (
                <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                  {erro}
                </p>
              )}

              <div className="border-t border-purple-100 pt-6">
                <button
                  type="submit"
                  disabled={carregando}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 p-4 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={19} />
                  {carregando ? "Enviando..." : "Abrir chamado"}
                </button>

                <p className="mt-3 text-center text-xs text-slate-400">
                  Confira as informações antes de enviar sua solicitação.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}