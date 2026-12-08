import Link from "next/link";
import { CONTACT, NOM, TARIF, eur } from "@/lib/site";
import { ghostBtn, primaryBtn } from "@/lib/ui";

const ETAPES = [
  ["Le fichier du fournisseur", "Tel qu’il arrive par mail : Excel ou CSV, plusieurs onglets, une ligne de titre… Pas besoin de le retoucher."],
  ["L’export de votre boutique", "Dans Shopify : Produits › Inventaire › Exporter. Une minute."],
  ["Vous vérifiez, vous importez", "Ruptures, retours en stock et chiffres suspects sont signalés. Vous décochez ce que vous voulez, puis importez le fichier dans Shopify."],
];

const GARANTIES = [
  "Vos fichiers ne quittent pas votre ordinateur : tout se passe dans le navigateur.",
  "Rien à installer sur la boutique, aucun accès à votre compte Shopify.",
  "Un produit absent du fichier fournisseur n’est jamais mis à 0.",
  "Lignes en double, « sur commande », quantités illisibles : mises de côté, avec la raison.",
  "Si le stock a bougé depuis l’export, Shopify refuse la ligne au lieu de l’écraser.",
];

const QUESTIONS = [
  ["Pourquoi ne pas importer directement le fichier du fournisseur dans Shopify ?", "Shopify n’accepte que son propre format (identifiant du produit, variante, emplacement…). L’outil fait la traduction."],
  ["Pourquoi l’export de ma boutique ?", "Pour savoir quels produits sont les vôtres, sous quel nom Shopify les connaît, et quel est le stock actuel (alertes et sécurité)."],
  ["J’ai plusieurs fournisseurs ?", "Chaque fichier se traite de la même façon ; l’outil retient les colonnes de chacun."],
  ["Et si je n’ai pas de références (SKU) dans Shopify ?", "Il faut une référence par produit, la même que celle du fournisseur. On les ajoute ensemble lors de la mise en place."],
];

export default function Accueil() {
  const sujet = encodeURIComponent(`${NOM} — je veux essayer`);
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:py-20">
      <p className="text-sm font-semibold text-accent">📦 {NOM}</p>
      <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
        Le stock de votre fournisseur dans Shopify, en 2 minutes.
      </h1>
      <p className="mt-4 text-lg text-muted">
        Déposez le fichier de votre fournisseur, récupérez un fichier qui met votre boutique à jour. Sans rien installer.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/outil?demo=1" className={primaryBtn}>Essayer avec des fichiers de démo</Link>
        <Link href="/outil" className={ghostBtn}>Essayer avec mes fichiers</Link>
      </div>

      <video src="/demo/demo_stock.mp4" poster="/demo/affiche.jpg" controls playsInline preload="metadata" className="mt-12 aspect-[9/16] w-full max-w-xs border border-line" />

      <h2 className="mt-16 text-2xl font-bold">Comment ça marche</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-3">
        {ETAPES.map(([titre, texte], i) => (
          <li key={titre} className="border border-line p-4">
            <p className="text-3xl font-black text-accent">{i + 1}</p>
            <p className="mt-2 font-semibold">{titre}</p>
            <p className="mt-1 text-sm text-muted">{texte}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-16 text-2xl font-bold">Sans risque pour votre boutique</h2>
      <ul className="mt-6 space-y-2">
        {GARANTIES.map((g) => <li key={g} className="flex gap-2"><span className="text-accent">✓</span>{g}</li>)}
      </ul>

      <h2 className="mt-16 text-2xl font-bold">Tarif</h2>
      <div className="mt-6 border border-line p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Offre de lancement</p>
        <p className="mt-2 flex items-baseline gap-3">
          <span className="text-5xl font-black tracking-tight">{eur(TARIF.lancement)}</span>
          <span className="text-lg font-semibold">/ mois</span>
          <s className="text-lg text-muted">{eur(TARIF.mois)}</s>
        </p>
        <p className="mt-1 text-sm font-semibold">Gardé à vie pour les {TARIF.places} premières boutiques, mise en place offerte</p>
        <p className="mt-1 text-xs text-muted">
          Ensuite {eur(TARIF.mois)} par mois et {eur(TARIF.miseEnPlace)} de mise en place. Sans engagement. TVA non applicable, art. 293 B du CGI.
        </p>
        <ul className="mt-5 space-y-2 text-sm">
          {["Fournisseurs et mises à jour illimités", "Mise en place avec vous : vos fournisseurs, vos références", "Rapport Excel de chaque mise à jour", "Aide en français, par e-mail"].map((t) => (
            <li key={t} className="flex gap-2"><span className="text-accent">✓</span>{t}</li>
          ))}
        </ul>
        <a href={`mailto:${CONTACT}?subject=${sujet}`} className={`${primaryBtn} mt-6 w-full py-3`}>Je veux l’essayer sur ma boutique</a>
      </div>

      <h2 className="mt-16 text-2xl font-bold">Questions</h2>
      <dl className="mt-6 space-y-5">
        {QUESTIONS.map(([q, r]) => (
          <div key={q}>
            <dt className="font-semibold">{q}</dt>
            <dd className="mt-1 text-sm text-muted">{r}</dd>
          </div>
        ))}
      </dl>

      <footer className="mt-20 border-t border-line pt-6 text-xs text-muted">
        {NOM} · Fait à Bordeaux · <a href={`mailto:${CONTACT}`} className="hover:underline">{CONTACT}</a>
        <br />Shopify est une marque de Shopify Inc. {NOM} est un service indépendant.
      </footer>
    </main>
  );
}
