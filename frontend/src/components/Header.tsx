
import { Bell, UserCircle } from "lucide-react";

interface HeaderProps {
  nomeUsuario: string;
}

export default function Header({ nomeUsuario }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-purple-100 bg-white px-5 py-4 md:px-8">
      <div>
        <p className="text-sm text-slate-500">Bem-vindo de volta,</p>
        <h2 className="text-lg font-bold text-[#211536]">
          {nomeUsuario}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notificações"
          className="rounded-full bg-purple-50 p-2.5 text-purple-700"
        >
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2 text-slate-600">
          <UserCircle size={28} />
        </div>
      </div>
    </header>
  );
}