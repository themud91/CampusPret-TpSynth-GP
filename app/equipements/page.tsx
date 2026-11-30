// page de gestion des equipements formulaire et liste lue depuis la base
import EquipementGestion from "@/components/EquipementGestion";
import EquipementForm from "@/components/EquipementForm";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Page() {
  const equipements = await prisma.equipement.findMany({
    orderBy: { id: "asc" },
    include: { emprunts: { where: { dateRetour: null } } },
  });

  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Gestion des équipements</h1>
      <EquipementForm />
      {equipements.length === 0 ? (
        <p className="text-slate-600">Aucun équipement enregistré.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equipements.map((e) => (
            <EquipementGestion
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
