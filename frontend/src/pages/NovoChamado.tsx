import { useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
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
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-2xl">
        <button
          onClick={onVoltar}
          className="mb-6 flex items-center gap-2 text-blue-700"
        >
          <ArrowLeft size={19} />
          Voltar ao painel
        </button>

        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold">Novo chamado</h1>

          <p className="mt-2 text-slate-500">
            Descreva o problema que você está enfrentando.
          </p>

          <form onSubmit={enviar} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block font-medium">
                Título do problema
              </label>

              <input
                required
                maxLength={100}
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ex: Computador não liga"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Descrição
              </label>

              <textarea
                required
                maxLength={2000}
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Explique detalhadamente o problema..."
                rows={5}
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Categoria
              </label>

              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full rounded-lg border p-3"
              >
                <option>Hardware</option>
                <option>Software</option>
                <option>Internet</option>
                <option>Impressora</option>
                <option>Outro</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Prioridade
              </label>

              <select
                value={prioridade}
                onChange={(e) => setPrioridade(e.target.value)}
                className="w-full rounded-lg border p-3"
              >
                <option value="BAIXA">Baixa</option>
                <option value="MEDIA">Média</option>
                <option value="ALTA">Alta</option>
              </select>
            </div>

            {erro && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {erro}
              </p>
            )}

            <button
              disabled={carregando}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 p-3 font-semibold text-white disabled:opacity-50"
            >
              <Send size={18} />
              {carregando ? "Enviando..." : "Abrir chamado"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}