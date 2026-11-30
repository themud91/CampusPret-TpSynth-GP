"use server";

// server actions des equipements creer modifier et supprimer
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type Etat = { type: "succes" | "erreur"; text: string; cle: number } | null;

const erreur = (text: string): Etat => ({ type: "erreur", text, cle: 0 });

function lireChamps(formData: FormData) {
  const nom = String(formData.get("nom") ?? "").trim();
  const categorie = String(formData.get("categorie") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const quantite = Number(formData.get("quantite"));

  if (!nom || !categorie) {
    return { erreur: "Le nom et la catégorie sont obligatoires.", data: null };
  }
  if (!Number.isInteger(quantite) || quantite < 1) {
    return { erreur: "La quantité doit être un entier supérieur ou égal à 1.", data: null };
  }
  return {
    erreur: null,
    data: { nom, categorie, description: description || null, quantiteTotale: quantite },
  };
}

export async function creerEquipement(_etat: Etat, formData: FormData): Promise<Etat> {
  const champs = lireChamps(formData);
  if (champs.data === null) return erreur(champs.erreur);

  try {
    await prisma.equipement.create({ data: champs.data });
  } catch {
    return erreur("Erreur d'enregistrement, réessayez plus tard.");
  }

  revalidatePath("/equipements");
  return { type: "succes", text: "Équipement ajouté.", cle: Date.now() };
}

export async function modifierEquipement(_etat: Etat, formData: FormData): Promise<Etat> {
  const id = Number(formData.get("id"));
  const champs = lireChamps(formData);
  if (champs.data === null) return erreur(champs.erreur);

  try {
    const actifs = await prisma.emprunt.count({
      where: { equipementId: id, dateRetour: null },
    });
    if (champs.data.quantiteTotale < actifs) {
      return erreur(`La quantité ne peut pas être inférieure aux prêts actifs (${actifs}).`);
    }
    await prisma.equipement.update({ where: { id }, data: champs.data });
  } catch {
    return erreur("Erreur de modification, réessayez plus tard.");
  }

  revalidatePath("/equipements");
  return { type: "succes", text: "Équipement modifié.", cle: Date.now() };
}

export async function supprimerEquipement(_etat: Etat, formData: FormData): Promise<Etat> {
  const id = Number(formData.get("id"));

  try {
    const total = await prisma.emprunt.count({ where: { equipementId: id } });
    if (total > 0) {
      return erreur("Suppression interdite, cet équipement a un historique de prêts.");
    }
    await prisma.equipement.delete({ where: { id } });
  } catch {
    return erreur("Erreur de suppression, réessayez plus tard.");
  }

  revalidatePath("/equipements");
  return { type: "succes", text: "Équipement supprimé.", cle: Date.now() };
}
