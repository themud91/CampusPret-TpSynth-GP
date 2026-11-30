"use client";

// formulaire de creation d'un emprunt relie a la server action
import { useActionState } from "react";
import { creerEmprunt } from "@/app/emprunts/actions";
import Message from "./Message";

type Option = { id: number; nom: string; disponible: number };

const champ = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900";

export default function EmpruntForm({ equipements }: { equipements: Option[] }) {
  const [etat, action, enCours] = useActionState(creerEmprunt, null);

  return (
    <form
      key={etat?.cle}
      action={action}
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-lg font-semibold">Enregistrer un emprunt</h2>
      {etat && <Message type={etat.type} text={etat.text} />}
      <select name="equipementId" defaultValue="" className={champ}>
        <option value="" disabled>
          Choisir un équipement
        </option>
        {equipements.map((e) => (
          <option key={e.id} value={e.id}>
            {e.nom} ({e.disponible > 0 ? `${e.disponible} disponible(s)` : "indisponible"})
          </option>
        ))}
      </select>
      <input name="nomEtudiant" placeholder="Nom de l'étudiant" className={champ} />
      <input name="courrielEtudiant" type="email" placeholder="Courriel de l'étudiant" className={champ} />
      <button
        disabled={enCours}
        className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Emprunter
      </button>
    </form>
  );
}
