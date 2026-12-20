import Link from "next/link";
import { CATALOGUE } from "@/lib/gainable";
import { eur } from "@/lib/site";
import { ghostBtn, primaryBtn } from "@/lib/ui";
import { Selecteur } from "./Selecteur";

const ETAPES = [
  ["Vous répondez à 8 questions", "Surface, isolation, pièces, place disponible : on vous indique le modèle adapté, ni trop petit ni trop gros."],
  ["Vous posez, tutoriels à l’appui", "Unité intérieure, gaines, bouches, évacuation de l’eau, unité extérieure : chaque étape est détaillée."],
  ["Un professionnel met en service", "Raccordement du circuit, tirage au vide et démarrage : c’est la seule partie réservée à un frigoriste."],
];

export default function Boutique() {
  return (
    <main>
      <h1 className="mt-10 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Votre climatisation gainable, posée par vous.</h1>
      <p className="mt-4 text-lg text-muted">Le bon modèle pour votre logement, les tutoriels pour l’installer, et un professionnel pour la mise en service.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#choisir" className={primaryBtn}>Trouver mon gainable</a>
        <Link href="/gainable/tutoriels" className={ghostBtn}>Voir les tutoriels de pose</Link>
      </div>

      <ol className="mt-12 grid gap-4 sm:grid-cols-3">
        {ETAPES.map(([titre, texte], i) => (
          <li key={titre} className="border border-line p-4">
            <p className="text-3xl font-black text-accent">{i + 1}</p>
            <p className="mt-2 font-semibold">{titre}</p>
            <p className="mt-1 text-sm text-muted">{texte}</p>
          </li>
        ))}
      </ol>

      <h2 id="choisir" className="mt-16 scroll-mt-4 text-2xl font-bold">Quel gainable pour mon logement ?</h2>
      <Selecteur />

      <h2 id="catalogue" className="mt-16 scroll-mt-4 text-2xl font-bold">Catalogue</h2>
      <div className="mt-6 overflow-x-auto border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface text-xs text-muted">
            <tr>{["Modèle", "Prix TTC", "Froid / chaud", "Hauteur", "Pièces", "Gamme"].map((t) => <th key={t} className="px-3 py-2 font-medium">{t}</th>)}</tr>
          </thead>
          <tbody>
            {CATALOGUE.map((m) => (
              <tr key={m.id} className="border-t border-line">
                <td className="px-3 py-2 font-semibold"><Link href={`/gainable/produit/${m.id}`} className="hover:underline">{m.nom}</Link></td>
                <td className="whitespace-nowrap px-3 py-2 font-semibold">{eur(m.prix)}</td>
                <td className="whitespace-nowrap px-3 py-2">{m.froidKw.toLocaleString("fr-FR")} / {m.chaudKw.toLocaleString("fr-FR")} kW</td>
                <td className="whitespace-nowrap px-3 py-2">{m.hauteurMm} mm</td>
                <td className="whitespace-nowrap px-3 py-2">jusqu’à {m.piecesMax}</td>
                <td className="whitespace-nowrap px-3 py-2">{m.gamme}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
