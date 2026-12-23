
interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const estilos: Record<string, string> = {
    ABERTO: "bg-amber-100 text-amber-800",
    EM_ANDAMENTO: "bg-blue-100 text-blue-800",
    CONCLUIDO: "bg-green-100 text-green-800",
  };

  const nomes: Record<string, string> = {
    ABERTO: "Aberto",
    EM_ANDAMENTO: "Em andamento",
    CONCLUIDO: "Concluído",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        estilos[status] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {nomes[status] ?? status}
    </span>
  );
}