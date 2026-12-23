
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  titulo: string;
  valor: number;
  descricao: string;
  Icone: LucideIcon;
}

export default function StatCard({
  titulo,
  valor,
  descricao,
  Icone,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{titulo}</p>
        <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
          <Icone size={21} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold text-slate-900">{valor}</p>
      <p className="mt-1 text-xs text-slate-500">{descricao}</p>
    </div>
  );
}