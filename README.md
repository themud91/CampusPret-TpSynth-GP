# CampusPret

Application web de gestion de prets de materiel informatique pour un cegep.
Projet de synthese du cours 420-VA9-LP Programmation avancee, session 2026.
Auteur Guillermo Perez.

## Application en ligne

https://campuspret-gp.vercel.app

## Technologies

- Next.js 16 (App Router) et React 19 avec TypeScript
- Tailwind CSS 4
- Prisma 7 avec PostgreSQL heberge sur Supabase
- Git et GitHub, deploiement sur Vercel

## Pages

- `/` catalogue du materiel avec disponibilite
- `/equipements` ajout, modification et suppression des equipements
- `/emprunts` creation des prets, historique et retours
- `/a-propos` developpeur et technologies

## Prerequis

- Node.js 20 ou plus
- Une base PostgreSQL (Supabase ou locale)

## Installation

```bash
git clone https://github.com/themud91/CampusPret-TpSynth-GP.git
cd CampusPret-TpSynth-GP
npm install
```

## Variables d'environnement

Creer un fichier `.env` a la racine avec une seule variable.

```
DATABASE_URL="postgresql://utilisateur:motdepasse@hote:5432/base"
```

Le fichier `.env` est ignore par Git. Sur Vercel, la meme variable est
declaree dans Settings, Environment Variables.

## Base de donnees

Toutes les commandes Prisma utilisent le fichier `prisma7.config.ts`.

```bash
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
```

Avec Prisma 7, `migrate dev` ne genere pas le client, il faut donc
lancer `generate` apres un clonage.

## Lancement

```bash
npm run dev
```

Ouvrir http://localhost:3000. Pour la production, `npm run build`
execute `prisma generate` puis `next build`.

## Modele de donnees

- Equipement  id, nom, categorie, description (optionnelle), quantiteTotale
- Emprunt  id, nomEtudiant, courrielEtudiant, dateEmprunt, dateRetour (nullable), equipementId
- Relation un equipement pour plusieurs emprunts, cle etrangere equipementId

## Regles de gestion

- RG-01 quantiteTotale est un entier superieur ou egal a 1
- RG-02 disponibilite egale quantiteTotale moins les prets actifs
- RG-03 aucun pret si la disponibilite est 0
- RG-04 un pret concerne une unite, nom et courriel obligatoires
- RG-05 un pret deja retourne ne peut pas etre retourne de nouveau
- RG-06 un equipement ayant un historique de prets ne peut pas etre supprime
- RG-07 quantiteTotale ne peut pas descendre sous le nombre de prets actifs
- RG-08 messages d'erreur clairs, l'application ne plante pas

## Architecture

Les pages sont des Server Components qui lisent la base avec Prisma.
Les modifications passent par des Server Actions dans
`app/equipements/actions.ts` et `app/emprunts/actions.ts`.
Les composants reutilisables se trouvent dans `components/`.
