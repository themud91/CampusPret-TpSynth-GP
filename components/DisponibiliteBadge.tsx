export default function DisponibiliteBadge({
  disponible,
  total,
}: {
  disponible: number;
  total: number;
}) {
  const ok = disponible > 0;
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${
        ok ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {ok ? `Disponible : ${disponible} / ${total}` : "Indisponible"}
    </span>
  );
}
