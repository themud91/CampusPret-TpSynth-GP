// page d accueil catalogue lu depuis la base
import EquipementCard from "@/components/EquipementCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Page() {
  const equipements = await prisma.equipement.findMany({
    orderBy: { id: "asc" },
    include: { emprunts: { where: { dateRetour: null } } },
  });

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Catalogue du matériel</h1>
      {equipements.length === 0 ? (
        <p className="text-slate-600">Aucun équipement enregistré.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equipements.map((e) => (
            <EquipementCard
              key={e.id}
              equipement={{
                id: e.id,
                nom: e.nom,
                categorie: e.categorie,
                description: e.description ?? "",
                quantiteTotale: e.quantiteTotale,
                disponible: e.quantiteTotale - e.emprunts.length,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
