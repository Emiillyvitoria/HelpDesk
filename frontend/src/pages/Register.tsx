import { useState } from "react";
import { Headset } from "lucide-react";
import api from "../services/api";

interface RegisterProps {
  onRegister: () => void;
  onBack: () => void;
}

export default function Register({ onRegister, onBack }: RegisterProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function cadastrar(event: React.FormEvent) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      await api.post("/usuarios/cadastro", {
        nome,
        email,
        senha,
      });

      alert("Cadastro realizado com sucesso!");
      onRegister();
    } catch (error: any) {
      setErro(
        error.response?.data?.erro || "Não foi possível realizar o cadastro."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 flex items-center gap-3 text-blue-700">
          <Headset size={32} />
          <h1 className="text-2xl font-bold">HelpDesk Campus</h1>
        </div>

        <h2 className="text-2xl font-bold">Criar conta</h2>
        <p className="mt-2 text-slate-500">
          Preencha seus dados para começar.
        </p>

        <form onSubmit={cadastrar} className="mt-6 space-y-4">
          <input
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome completo"
            className="w-full rounded-lg border p-3"
          />

          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            className="w-full rounded-lg border p-3"
          />

          <input
            required
            type="password"
            minLength={6}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Senha (mínimo 6 caracteres)"
            className="w-full rounded-lg border p-3"
          />

          {erro && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {erro}
            </p>
          )}

          <button
            disabled={carregando}
            className="w-full rounded-lg bg-blue-700 p-3 font-semibold text-white disabled:opacity-50"
          >
            {carregando ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        <button
          onClick={onBack}
          className="mt-5 w-full text-sm text-blue-700"
        >
          Voltar para login
        </button>
      </div>
    </main>
  );
}