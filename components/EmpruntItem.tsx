"use client";

// ligne d'historique d'un emprunt avec bouton de retour
import { useActionState } from "react";
import { retournerEmprunt } from "@/app/emprunts/actions";
import Message from "./Message";

type Emprunt = {
  id: number;
  nomEtudiant: string;
  courrielEtudiant: string;
  equipementNom: string;
  dateEmprunt: string;
  dateRetour: string | null;
};

export default function EmpruntItem({ emprunt }: { emprunt: Emprunt }) {
  const [etat, action, enCours] = useActionState(retournerEmprunt, null);
  const actif = emprunt.dateRetour === null;

  return (
    <li className="grid gap-2 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>{emprunt.equipementNom}</strong>, {emprunt.nomEtudiant} ({emprunt.courrielEtudiant})
        </span>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            actif ? "bg-amber-100 text-amber-800" : "bg-slate-200 text-slate-700"
          }`}
        >
          {actif ? "Actif" : "Retourné"}
        </span>
      </div>
      <p className="text-sm text-slate-600">
        Emprunté le {emprunt.dateEmprunt}
        {emprunt.dateRetour && `, retourné le ${emprunt.dateRetour}`}
      </p>
      <form action={action}>
        <input type="hidden" name="id" value={emprunt.id} />
        <button
          disabled={enCours}
          className="rounded-lg bg-slate-200 px-3 py-1 text-slate-900 disabled:opacity-50"
        >
          Retourner
        </button>
      </form>
      {etat && <Message type={etat.type} text={etat.text} />}
    </li>
  );
}
