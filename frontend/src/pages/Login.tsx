
import { useState } from "react";
import { Headset, Lock, Mail, ArrowRight } from "lucide-react";
import api from "../services/api";

interface LoginProps {
  onLogin: (usuario: any) => void;
  onRegister: () => void;
}

export default function Login({ onLogin, onRegister }: LoginProps) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event: React.FormEvent) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const resposta = await api.post("/usuarios/login", {
        email,
        senha,
      });

      onLogin(resposta.data.usuario);
    } catch (error: any) {
      setErro(
        error.response?.data?.erro || "Não foi possível realizar o login."
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F6FC] p-5">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-2xl shadow-purple-200/40 md:grid-cols-2">

        {/* LADO ESQUERDO */}
        <section className="relative flex flex-col justify-center overflow-hidden bg-[#211536] p-10 text-white md:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/20" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-purple-500/20" />

          <div className="relative z-10">
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600 shadow-lg shadow-purple-900/40">
              <Headset size={34} />
            </div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
              Central de atendimento
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              HelpDesk
              <span className="block text-purple-400">Campus</span>
            </h1>

            <p className="mt-6 max-w-sm leading-7 text-purple-100/80">
              Sua central de atendimento técnico. Abra chamados e acompanhe
              suas solicitações de forma simples e organizada.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm text-purple-200">
              <div className="h-1.5 w-10 rounded-full bg-purple-400" />
              <span>Organização e suporte em um só lugar.</span>
            </div>
          </div>
        </section>

        {/* LADO DIREITO */}
        <section className="flex flex-col justify-center p-8 md:p-12">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-purple-600">
              ACESSO AO SISTEMA
            </p>

            <h2 className="text-3xl font-bold text-[#211536]">
              Bem-vindo!
            </h2>

            <p className="mt-2 text-slate-500">
              Entre para acessar sua conta.
            </p>
          </div>

          <form onSubmit={entrar} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                E-mail
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-[#FAF9FD] px-4 transition focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                <Mail size={19} className="text-purple-500" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full bg-transparent py-3.5 text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Senha
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-purple-100 bg-[#FAF9FD] px-4 transition focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                <Lock size={19} className="text-purple-500" />

                <input
                  type="password"
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Sua senha"
                  className="w-full bg-transparent py-3.5 text-slate-800 outline-none placeholder:text-slate-400"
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
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 font-semibold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {carregando ? "Entrando..." : "Entrar"}
              {!carregando && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="mt-8 border-t border-purple-100 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Ainda não possui conta?
            </p>

            <button
              type="button"
              onClick={onRegister}
              className="mt-2 font-bold text-purple-600 transition hover:text-purple-800"
            >
              Criar minha conta
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
