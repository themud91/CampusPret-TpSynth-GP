// page de gestion des emprunts formulaire et historique
import EmpruntForm from "@/components/EmpruntForm";
import EmpruntItem from "@/components/EmpruntItem";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const formatDate = (d: Date) => d.toLocaleDateString("fr-CA");

export default async function Page() {
  const equipements = await prisma.equipement.findMany({
    orderBy: { nom: "asc" },
    include: { emprunts: { where: { dateRetour: null } } },
  });
  const emprunts = await prisma.emprunt.findMany({
    orderBy: { dateEmprunt: "desc" },
    include: { equipement: true },
  });

  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Gestion des emprunts</h1>
      <EmpruntForm
        equipements={equipements.map((e) => ({
          id: e.id,
          nom: e.nom,
          disponible: e.quantiteTotale - e.emprunts.length,
        }))}
      />
      {emprunts.length === 0 ? (
        <p className="text-slate-600">Aucun emprunt enregistré.</p>
      ) : (
        <ul className="grid gap-3">
          {emprunts.map((m) => (
            <EmpruntItem
              key={m.id}
              emprunt={{
                id: m.id,
                nomEtudiant: m.nomEtudiant,
                courrielEtudiant: m.courrielEtudiant,
                equipementNom: m.equipement.nom,
                dateEmprunt: formatDate(m.dateEmprunt),
                dateRetour: m.dateRetour ? formatDate(m.dateRetour) : null,
              }}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
