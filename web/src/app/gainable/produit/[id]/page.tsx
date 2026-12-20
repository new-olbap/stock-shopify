import Link from "next/link";
import { notFound } from "next/navigation";
import { BOUTIQUE, CATALOGUE, OPTIONS } from "@/lib/gainable";
import { eur } from "@/lib/site";
import { primaryBtn } from "@/lib/ui";

export const dynamicParams = false;
export const generateStaticParams = () => CATALOGUE.map((m) => ({ id: m.id }));

const INCLUS = [
  "Unité intérieure gainable et unité extérieure, réversibles (froid et chaud)",
  "Télécommande filaire programmable",
  "Notice de pose et accès aux tutoriels",
  "Aide par e-mail pendant votre chantier",
];

// La loi impose une mise en service par une entreprise habilitée : on demande à la commande comment elle sera faite.
const MISES_EN_SERVICE = [
  ["Avec la mise en service", `Un frigoriste partenaire vient raccorder et démarrer l’installation : + ${eur(OPTIONS.miseEnService)}.`, "Je souhaite le forfait mise en service."],
  ["J’ai mon frigoriste", "Vous nous renvoyez le contrat de mise en service signé avec lui (Cerfa n° 15498*02) avant l’expédition.", "J'ai mon frigoriste : je vous renvoie le Cerfa 15498*02 signé."],
  ["Je suis professionnel", "Vous joignez votre attestation de capacité à la commande.", "Je suis professionnel : je joins mon attestation de capacité."],
];

export default async function Produit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = CATALOGUE.find((x) => x.id === id);
  if (!m) notFound();
  const kw = (n: number) => `${n.toLocaleString("fr-FR")} kW`;
  const lien = (choix: string) =>
    `mailto:${BOUTIQUE.contact}?subject=${encodeURIComponent(`Commande — ${m.nom}`)}&body=${encodeURIComponent(`Bonjour,\n\nJe souhaite commander : ${m.nom} (${eur(m.prix)}).\n${choix}\n\nAdresse de livraison :\nTéléphone :\nSurface, nombre de pièces, combles ou faux plafond :\n`)}`;

  return (
    <main>
      <p className="mt-8 text-sm text-muted"><Link href="/gainable#catalogue" className="hover:underline">← Catalogue</Link></p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">{m.gamme}</p>
      <h1 className="mt-1 text-3xl font-black">{m.nom}</h1>
      <p className="mt-3 text-4xl font-black tracking-tight">{eur(m.prix)} <span className="text-base font-semibold text-muted">TTC</span></p>

      <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
        {[["Puissance froid", kw(m.froidKw)], ["Puissance chaud", kw(m.chaudKw)], ["Hauteur de l’unité", `${m.hauteurMm} mm`], ["Pièces alimentées", `jusqu’à ${m.piecesMax}`]].map(([t, v]) => (
          <div key={t} className="bg-bg p-4"><dt className="text-xs text-muted">{t}</dt><dd className="text-xl font-black">{v}</dd></div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted">
        Pas sûr que ce soit le bon ? <Link href="/gainable#choisir" className="font-semibold text-ink hover:underline">Vérifiez en 1 minute</Link>.
      </p>

      <h2 className="mt-12 text-xl font-bold">Dans le colis</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {INCLUS.map((t) => <li key={t} className="flex gap-2"><span className="text-accent">✓</span>{t}</li>)}
      </ul>
      <p className="mt-3 text-sm text-muted">
        Gaines, plénum et bouches : {eur(OPTIONS.kitParPiece)} par pièce. Zonage pièce par pièce : {eur(OPTIONS.zonageParPiece)} par pièce.{" "}
        <Link href="/gainable/tutoriels" className="font-semibold text-ink hover:underline">Voir comment ça se pose</Link>.
      </p>

      <h2 className="mt-12 text-xl font-bold">Commander</h2>
      <p className="mt-2 text-sm text-muted">Choisissez comment l’appareil sera mis en service. Nous vous répondons avec le devis complet, le délai et le lien de paiement.</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {MISES_EN_SERVICE.map(([titre, texte, choix]) => (
          <li key={titre} className="flex flex-col border border-line p-4">
            <p className="font-semibold">{titre}</p>
            <p className="mt-1 flex-1 text-sm text-muted">{texte}</p>
            <a href={lien(choix)} className={`${primaryBtn} mt-4`}>Commander</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
