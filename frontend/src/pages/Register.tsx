
import { useState } from "react";
import { Headset, User, Mail, Lock, ArrowLeft, UserPlus } from "lucide-react";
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
    <main className="flex min-h-screen items-center justify-center bg-[#F8F6FC] p-5">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-2xl shadow-purple-200/40">

        <div className="bg-[#211536] px-8 py-8 text-white">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600">
            <Headset size={30} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest text-purple-300">
            HelpDesk Campus
          </p>

          <h1 className="mt-2 text-3xl font-bold">Criar conta</h1>

          <p className="mt-2 text-sm text-purple-100/80">
            Faça seu cadastro para acessar a central de atendimento.
          </p>
        </div>

        <div className="p-8">
          <form onSubmit={cadastrar} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Nome completo
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-[#FAF9FD] px-4 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                <User size={19} className="text-purple-500" />
                <input
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite seu nome"
                  className="w-full bg-transparent py-3.5 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                E-mail
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-[#FAF9FD] px-4 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                <Mail size={19} className="text-purple-500" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full bg-transparent py-3.5 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Senha
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-[#FAF9FD] px-4 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                <Lock size={19} className="text-purple-500" />
                <input
                  required
                  type="password"
                  minLength={6}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Mínimo de 6 caracteres"
                  className="w-full bg-transparent py-3.5 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {erro && (
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 disabled:opacity-50"
            >
              <UserPlus size={19} />
              {carregando ? "Cadastrando..." : "Criar minha conta"}
            </button>
          </form>

          <div className="mt-7 border-t border-purple-100 pt-5 text-center">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 transition hover:text-purple-800"
            >
              <ArrowLeft size={17} />
              Voltar para login
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}