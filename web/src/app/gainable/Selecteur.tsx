"use client";
// « Quel gainable pour mon logement ? » : le résultat se met à jour à chaque réponse.
import Link from "next/link";
import { useState } from "react";
import { Choix } from "@/lib/Choix";
import { BOUTIQUE, CLIMAT, ESPACE, ISOLATION, USAGE, conseiller, type Reponses } from "@/lib/gainable";
import { eur } from "@/lib/site";
import { ghostBtn, inputCls, primaryBtn } from "@/lib/ui";

const options = (o: Record<string, string>) => Object.entries(o) as [string, string][];

export function Selecteur() {
  const [r, setR] = useState<Reponses>({ surface: 80, hauteur: 2.5, pieces: 4, isolation: "moyenne", climat: "tempere", usage: "clim", espaceMm: 9999, zonage: false });
  const regler = (champ: Partial<Reponses>) => setR((avant) => ({ ...avant, ...champ }));
  const c = conseiller(r);

  const nombre = (label: string, champ: "surface" | "hauteur" | "pieces", pas: number) => (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <input type="number" inputMode="decimal" step={pas} value={Number.isNaN(r[champ]) ? "" : r[champ]} onChange={(e) => regler({ [champ]: e.target.valueAsNumber })} className={`${inputCls} mt-1`} />
    </label>
  );

  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2">
      <div className="grid content-start gap-4">
        {nombre("Surface à climatiser (m²)", "surface", 1)}
        {nombre("Hauteur sous plafond (m)", "hauteur", 0.1)}
        {nombre("Nombre de pièces à alimenter", "pieces", 1)}
        <Choix label="Isolation du logement" valeur={r.isolation} surChoix={(v) => regler({ isolation: v as Reponses["isolation"] })} options={options(ISOLATION)} />
        <Choix label="Climat" valeur={r.climat} surChoix={(v) => regler({ climat: v as Reponses["climat"] })} options={options(CLIMAT)} />
        <Choix label="Utilisation" valeur={r.usage} surChoix={(v) => regler({ usage: v as Reponses["usage"] })} options={options(USAGE)} />
        <Choix label="Où cacher l’appareil et les gaines ?" valeur={String(r.espaceMm)} surChoix={(v) => regler({ espaceMm: +v })} options={options(ESPACE)} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={r.zonage} onChange={(e) => regler({ zonage: e.target.checked })} className="size-4 accent-[var(--accent)]" />
          Régler la température pièce par pièce
        </label>
      </div>

      <div aria-live="polite" className="self-start border border-line p-5">
        {c.modele ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Notre conseil</p>
            <p className="mt-2 text-2xl font-black">{c.modele.nom}</p>
            <p className="mt-2 text-sm text-muted">{c.raison}</p>
            <table className="mt-4 w-full text-sm">
              <tbody>
                {c.lignes.map(([nom, prix]) => (
                  <tr key={nom} className="border-t border-line"><td className="py-2 pr-3">{nom}</td><td className="whitespace-nowrap py-2 text-right">{eur(prix)}</td></tr>
                ))}
                <tr className="border-t border-line font-bold"><td className="py-2 pr-3">Total TTC</td><td className="whitespace-nowrap py-2 text-right">{eur(c.total)}</td></tr>
              </tbody>
            </table>
            <Link href={`/gainable/produit/${c.modele.id}`} className={`${primaryBtn} mt-4 w-full`}>Voir la fiche et commander</Link>
            <p className="mt-3 text-xs text-muted">Estimation à partir de vos réponses. Nous la vérifions avec vous avant l’envoi. Mise en service par un professionnel en plus.</p>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-warn">Pas de modèle à conseiller</p>
            <p className="mt-2 text-sm">{c.raison}</p>
            {c.besoinKw > 0 && <a href={`mailto:${BOUTIQUE.contact}?subject=${encodeURIComponent("Quel gainable pour mon logement ?")}`} className={`${ghostBtn} mt-4 w-full`}>Nous écrire</a>}
          </>
        )}
      </div>
    </div>
  );
}
