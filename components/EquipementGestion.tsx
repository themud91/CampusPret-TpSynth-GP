"use client";

// carte de gestion d'un equipement avec modifier et supprimer
import { useState, useActionState } from "react";
import { modifierEquipement, supprimerEquipement, type Etat } from "@/app/equipements/actions";
import DisponibiliteBadge from "./DisponibiliteBadge";
import Message from "./Message";

type Equipement = {
  id: number;
  nom: string;
  categorie: string;
  description: string;
  quantiteTotale: number;
  disponible: number;
};

const champ = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900";

export default function EquipementGestion({ equipement }: { equipement: Equipement }) {
  const [edition, setEdition] = useState(false);

  const [etatModif, actionModif, enCoursModif] = useActionState(
    async (etat: Etat, formData: FormData) => {
      const resultat = await modifierEquipement(etat, formData);
      if (resultat?.type === "succes") setEdition(false);
      return resultat;
    },
    null
  );
  const [etatSuppr, actionSuppr, enCoursSuppr] = useActionState(supprimerEquipement, null);

  return (
    <article className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {edition ? (
        <form action={actionModif} className="grid gap-3">
          <input type="hidden" name="id" value={equipement.id} />
          <input name="nom" defaultValue={equipement.nom} className={champ} />
          <input name="categorie" defaultValue={equipement.categorie} className={champ} />
          <input name="description" defaultValue={equipement.description} className={champ} />
          <input name="quantite" type="number" defaultValue={equipement.quantiteTotale} className={champ} />
          <div className="flex gap-2">
            <button disabled={enCoursModif} className="rounded-lg bg-blue-600 px-3 py-1 text-white disabled:opacity-50">
              Enregistrer
            </button>
            <button type="button" onClick={() => setEdition(false)} className="rounded-lg bg-slate-200 px-3 py-1 text-slate-900">
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <>
          <h2 className="text-lg font-semibold">{equipement.nom}</h2>
          <p className="text-sm text-slate-600">{equipement.categorie}</p>
          {equipement.description && (
            <p className="text-sm text-slate-700">{equipement.description}</p>
          )}
          <div>
            <DisponibiliteBadge disponible={equipement.disponible} total={equipement.quantiteTotale} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setEdition(true)} className="rounded-lg bg-slate-200 px-3 py-1 text-slate-900">
              Modifier
            </button>
            <form action={actionSuppr}>
              <input type="hidden" name="id" value={equipement.id} />
              <button disabled={enCoursSuppr} className="rounded-lg bg-red-600 px-3 py-1 text-white disabled:opacity-50">
                Supprimer
              </button>
            </form>
          </div>
        </>
      )}
      {etatModif && <Message type={etatModif.type} text={etatModif.text} />}
      {etatSuppr && <Message type={etatSuppr.type} text={etatSuppr.text} />}
    </article>
  );
}
