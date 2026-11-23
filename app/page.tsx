import EquipementCard from "@/components/EquipementCard";

const equipements = [
  { id: 1, nom: "Portable Dell 15", categorie: "Ordinateur", description: "15 pouces, 16 Go de RAM", quantiteTotale: 2, disponible: 2 },
  { id: 2, nom: "iPad Air", categorie: "Tablette", description: "", quantiteTotale: 1, disponible: 0 },
  { id: 3, nom: "Projecteur Epson", categorie: "Projecteur", description: "Full HD", quantiteTotale: 3, disponible: 1 },
];

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Catalogue du matériel</h1>
      {equipements.length === 0 ? (
        <p className="text-slate-600">Aucun équipement enregistré.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equipements.map((e) => (
            <EquipementCard key={e.id} equipement={e} />
          ))}
        </div>
      )}
    </div>
  );
}
