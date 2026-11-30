"use client";

// formulaire d'ajout d'equipement relie a la server action
import { useActionState } from "react";
import { creerEquipement } from "@/app/equipements/actions";
import Message from "./Message";

const champ = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900";

export default function EquipementForm() {
  const [etat, action, enCours] = useActionState(creerEquipement, null);

  return (
    <form
      key={etat?.cle}
      action={action}
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-lg font-semibold">Ajouter un équipement</h2>
      {etat && <Message type={etat.type} text={etat.text} />}
      <input name="nom" placeholder="Nom" className={champ} />
      <input name="categorie" placeholder="Catégorie" className={champ} />
      <input name="description" placeholder="Description (facultatif)" className={champ} />
      <input name="quantite" type="number" defaultValue={1} placeholder="Quantité totale" className={champ} />
      <button
        disabled={enCours}
        className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Ajouter
      </button>
    </form>
  );
}
