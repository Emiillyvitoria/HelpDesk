import { useState } from "react";
import { Headset, Lock, Mail } from "lucide-react";

interface LoginProps {
  onLogin: () => void;
  onRegister: () => void;
}

export default function Login({ onLogin, onRegister }: LoginProps) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function entrar(event: React.FormEvent) {
    event.preventDefault();
    onLogin();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
        <section className="flex flex-col justify-center bg-blue-700 p-10 text-white">
          <Headset size={48} />
          <h1 className="mt-8 text-4xl font-bold">HelpDesk Campus</h1>
          <p className="mt-4 leading-7 text-blue-100">
            Sua central de atendimento técnico. Abra chamados e acompanhe
            suas solicitações de forma simples e organizada.
          </p>
        </section>

        <section className="p-8 md:p-12">
          <h2 className="text-3xl font-bold">Bem-vindo!</h2>
          <p className="mt-2 text-slate-500">
            Entre para acessar sua conta.
          </p>

          <form onSubmit={entrar} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                E-mail
              </label>
              <div className="flex items-center gap-3 rounded-lg border px-3">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full py-3 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Senha
              </label>
              <div className="flex items-center gap-3 rounded-lg border px-3">
                <Lock size={19} className="text-slate-400" />
                <input
                  type="password"
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Sua senha"
                  className="w-full py-3 outline-none"
                />
              </div>
            </div>

            <button className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800">
              Entrar
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Ainda não possui conta?{" "}
            <button onClick={onRegister} className="font-semibold text-blue-700">
              Cadastre-se
            </button>
          </p>
        </section>
      </div>
    </main>
  );
}