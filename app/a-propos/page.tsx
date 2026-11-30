// Page A propos... affiche le nom du developpeur et les technologies utilisees
const technologies = [
  { nom: "Next.js (App Router)", role: "Pages, navigation et Server Actions" },
  { nom: "React et TypeScript", role: "Composants, props et états" },
  { nom: "Tailwind CSS", role: "Styles et mise en page adaptable" },
  { nom: "Prisma", role: "Modèles Equipement et Emprunt" },
  { nom: "PostgreSQL (Supabase)", role: "Base de données persistante hébergée" },
  { nom: "Git et GitHub", role: "Gestion de versions" },
  { nom: "Vercel", role: "Déploiement en ligne" },
];

export default function Page() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">À propos</h1>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold">Développeur</h2>
        <p className="mt-2 text-slate-700">Guillermo Perez</p>
        <p className="text-sm text-slate-600">
          Projet de synthèse, 420-VA9-LP Programmation avancée, 2026
        </p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold">Technologies utilisées</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {technologies.map((t) => (
            <li key={t.nom} className="rounded-lg bg-slate-50 px-3 py-2">
              <span className="font-medium">{t.nom}</span>
              <span className="block text-sm text-slate-600">{t.role}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
