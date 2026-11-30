// Composant reutilisable affiche un message de succes ou d'erreur
export default function Message({
  type,
  text,
}: {
  type: "succes" | "erreur";
  text: string;
}) {
  return (
    <p
      className={`rounded-lg px-4 py-2 text-sm ${
        type === "succes"
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-800"
      }`}
    >
      {text}
    </p>
  );
}
