
import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  LogOut,
  Headset,
} from "lucide-react";

interface SidebarProps {
  nomeUsuario: string;
  tipoUsuario: string;
  onNovoChamado: () => void;
  onLogout: () => void;
}

export default function Sidebar({
  nomeUsuario,
  tipoUsuario,
  onNovoChamado,
  onLogout,
}: SidebarProps) {
  return (
    <aside className="flex w-full flex-col bg-[#211536] p-5 text-white md:min-h-screen md:w-64">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-purple-600 p-3">
          <Headset size={25} />
        </div>

        <div>
          <h1 className="text-lg font-bold">HelpDesk</h1>
          <p className="text-xs text-purple-200">Campus</p>
        </div>
      </div>

      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-purple-300">
        Menu principal
      </p>

      <nav className="flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-xl bg-purple-700 px-4 py-3 font-medium">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <button
          onClick={onNovoChamado}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-purple-100 transition hover:bg-purple-900"
        >
          <PlusCircle size={19} />
          Novo chamado
        </button>

        <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-purple-100">
          <Ticket size={19} />
          Gerenciamento
        </div>
      </nav>

      <div className="mt-auto border-t border-purple-900 pt-5">
        <p className="font-medium">{nomeUsuario}</p>
        <p className="mb-4 text-xs text-purple-300">{tipoUsuario}</p>

        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-purple-100 transition hover:bg-purple-900"
        >
          <LogOut size={19} />
          Sair
        </button>
      </div>
    </aside>
  );
}