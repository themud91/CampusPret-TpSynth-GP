"use client";

import { useState } from "react";
import DisponibiliteBadge from "./DisponibiliteBadge";

type Equipement = {
  id: number;
  nom: string;
  categorie: string;
  description: string;
  quantiteTotale: number;
  disponible: number;
};

export default function EquipementCard({ equipement }: { equipement: Equipement }) {
  const [details, setDetails] = useState(false);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">{equipement.nom}</h2>
      <p className="text-sm text-slate-600">{equipement.categorie}</p>
      <div className="mt-3">
        <DisponibiliteBadge disponible={equipement.disponible} total={equipement.quantiteTotale} />
      </div>
      <button
        onClick={() => setDetails(!details)}
        className="mt-4 rounded-lg bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
      >
        {details ? "Masquer" : "Voir"}
      </button>
      {details && (
        <p className="mt-3 text-sm text-slate-700">
          {equipement.description || "Aucune description."}
        </p>
      )}
    </article>
  );
}
