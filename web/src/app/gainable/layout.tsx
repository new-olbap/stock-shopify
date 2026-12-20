import type { Metadata } from "next";
import Link from "next/link";
import { BOUTIQUE } from "@/lib/gainable";

export const metadata: Metadata = {
  title: `${BOUTIQUE.nom} — Climatisation gainable à poser soi-même`,
  description: "Trouvez le gainable adapté à votre logement en 1 minute, posez-le vous-même avec nos tutoriels, et faites-le mettre en service par un professionnel.",
  robots: { index: false }, // démo : catalogue fictif, à retirer quand le vrai catalogue est en place
};

export default function BoutiqueLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <p className="border border-warn p-2 text-center text-xs text-warn">Démonstration : les modèles et les prix sont des exemples.</p>
      <header className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <Link href="/gainable" className="text-lg font-black">❄️ {BOUTIQUE.nom}</Link>
        <nav className="flex gap-5 text-sm font-semibold">
          <Link href="/gainable#choisir" className="hover:underline">Choisir</Link>
          <Link href="/gainable#catalogue" className="hover:underline">Catalogue</Link>
          <Link href="/gainable/tutoriels" className="hover:underline">Tutoriels de pose</Link>
        </nav>
      </header>
      {children}
      <footer className="mt-20 border-t border-line pt-6 text-xs text-muted">
        {BOUTIQUE.nom} · <a href={`mailto:${BOUTIQUE.contact}`} className="hover:underline">{BOUTIQUE.contact}</a>
        <br />Ces appareils contiennent un fluide frigorigène : la loi (décret n° 2015-1790) impose que le raccordement du circuit et la mise en service
        soient faits par une entreprise titulaire de l’attestation de capacité. Tout le reste, vous pouvez le poser vous-même.
      </footer>
    </div>
  );
}
