"use server";

// server actions des emprunts creer et retourner
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { Etat } from "@/app/equipements/actions";

const erreur = (text: string): Etat => ({ type: "erreur", text, cle: 0 });

function rafraichir() {
  revalidatePath("/emprunts");
  revalidatePath("/equipements");
}

export async function creerEmprunt(_etat: Etat, formData: FormData): Promise<Etat> {
  const equipementId = Number(formData.get("equipementId"));
  const nomEtudiant = String(formData.get("nomEtudiant") ?? "").trim();
  const courrielEtudiant = String(formData.get("courrielEtudiant") ?? "").trim();

  if (!equipementId) return erreur("Choisissez un équipement.");
  if (!nomEtudiant || !courrielEtudiant) {
    return erreur("Le nom et le courriel de l'étudiant sont obligatoires.");
  }
  if (!courrielEtudiant.includes("@")) return erreur("Le courriel n'est pas valide.");

  try {
    const equipement = await prisma.equipement.findUnique({ where: { id: equipementId } });
    if (!equipement) return erreur("Équipement introuvable.");

    const actifs = await prisma.emprunt.count({ where: { equipementId, dateRetour: null } });
    if (equipement.quantiteTotale - actifs <= 0) {
      return erreur("Aucune unité disponible pour cet équipement.");
    }

    await prisma.emprunt.create({ data: { equipementId, nomEtudiant, courrielEtudiant } });
  } catch {
    return erreur("Erreur d'enregistrement, réessayez plus tard.");
  }

  rafraichir();
  return { type: "succes", text: "Emprunt enregistré.", cle: Date.now() };
}

export async function retournerEmprunt(_etat: Etat, formData: FormData): Promise<Etat> {
  const id = Number(formData.get("id"));

  try {
    const emprunt = await prisma.emprunt.findUnique({ where: { id } });
    if (!emprunt) return erreur("Emprunt introuvable.");
    if (emprunt.dateRetour !== null) return erreur("Cet emprunt a déjà été retourné.");

    await prisma.emprunt.update({ where: { id }, data: { dateRetour: new Date() } });
  } catch {
    return erreur("Erreur de retour, réessayez plus tard.");
  }

  rafraichir();
  return { type: "succes", text: "Retour enregistré.", cle: Date.now() };
}
