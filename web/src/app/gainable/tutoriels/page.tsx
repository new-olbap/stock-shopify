import Link from "next/link";
import { BOUTIQUE } from "@/lib/gainable";

type Tuto = { id: string; titre: string; duree: string; outils: string; etapes: string[]; attention?: string };

// Trame générale : la notice du modèle livré prime toujours (cotes, sections de câble, longueurs de liaison).
const TUTORIELS: Tuto[] = [
  {
    id: "preparer",
    titre: "Avant de commander : vérifier que ça passe",
    duree: "1 heure",
    outils: "Mètre, lampe, niveau",
    etapes: [
      "Mesurez la hauteur libre dans les combles ou le faux plafond, à l’endroit le plus central du logement : c’est là que ira l’unité intérieure.",
      "Prévoyez une trappe de visite sous l’appareil (au moins 60 × 60 cm) : sans elle, impossible de nettoyer le filtre ou de dépanner.",
      "Repérez le chemin des gaines vers chaque pièce, et celui de la reprise d’air (une grille dans le couloir, en général).",
      "Choisissez l’emplacement de l’unité extérieure : au sol ou sur un mur porteur, à l’air libre, loin des chambres et des fenêtres des voisins.",
      "Vérifiez qu’une ligne électrique dédiée peut partir du tableau, et qu’il y reste de la place pour son disjoncteur.",
      "En copropriété, demandez l’accord de l’assemblée. En maison, une unité extérieure visible de la rue peut demander une déclaration préalable : renseignez-vous en mairie.",
    ],
  },
  {
    id: "unite-interieure",
    titre: "Poser l’unité intérieure",
    duree: "Une demi-journée, à deux",
    outils: "Perceuse, tiges filetées M8 ou M10, chevilles adaptées au support, plots antivibratiles, niveau",
    etapes: [
      "Tracez les quatre points de fixation avec le gabarit fourni dans le carton.",
      "Fixez les tiges filetées dans la charpente ou la dalle. Jamais dans le placo seul : l’appareil pèse 25 à 45 kg.",
      "Suspendez l’unité avec les plots antivibratiles, écrous et contre-écrous serrés.",
      "Réglez-la de niveau, avec une très légère pente vers la sortie d’eau de condensation.",
      "Laissez de la place derrière pour la reprise d’air et sur le côté pour les raccords et le boîtier électrique.",
    ],
    attention: "Dans des combles perdus, l’appareil et les gaines sont hors du volume chauffé : prenez des gaines à isolant épais (50 mm) et ne laissez aucun raccord à nu.",
  },
  {
    id: "gaines",
    titre: "Monter les gaines et les bouches",
    duree: "Une journée",
    outils: "Scie cloche ou scie à placo, cutter, colliers, ruban adhésif aluminium, suspentes",
    etapes: [
      "Fixez le plénum de soufflage sur la sortie de l’unité, avec la bande adhésive aluminium sur tout le tour.",
      "Découpez le plafond à l’emplacement de chaque bouche : au-dessus de la porte, pour souffler vers la fenêtre.",
      "Tirez une gaine isolée du plénum à chaque bouche, la plus courte et la plus droite possible. Pas de coude serré, pas de gaine écrasée.",
      "Serrez chaque raccord avec un collier, puis recouvrez-le d’adhésif aluminium : une fuite d’air, c’est de la puissance perdue.",
      "Suspendez les gaines tous les 1,5 m pour qu’elles ne pendent pas.",
      "Posez la grille de reprise avec son filtre, reliée à l’arrière de l’unité.",
      "Laissez 1 à 2 cm sous les portes : l’air soufflé dans une pièce doit pouvoir revenir vers la reprise.",
    ],
  },
  {
    id: "condensats",
    titre: "Évacuer l’eau de condensation",
    duree: "2 heures",
    outils: "Tube PVC 32 mm, colle PVC, siphon, colliers, niveau",
    etapes: [
      "Raccordez un tube PVC à la sortie d’eau de l’unité.",
      "Donnez-lui une pente continue d’au moins 1 cm par mètre jusqu’à une évacuation d’eaux usées ou de pluie.",
      "Ajoutez un siphon avant le raccordement à l’évacuation, pour bloquer les odeurs.",
      "Si la pente est impossible, installez une pompe de relevage (certains modèles l’ont d’origine).",
      "Testez : versez un litre d’eau dans le bac de l’unité et vérifiez qu’elle s’écoule sans fuite.",
    ],
    attention: "Une évacuation mal faite, c’est un dégât des eaux dans le plafond. Ne refermez rien avant d’avoir fait le test.",
  },
  {
    id: "unite-exterieure",
    titre: "Installer l’unité extérieure et passer les liaisons",
    duree: "Une demi-journée",
    outils: "Perforateur, carotteuse ou trépan 65 mm, supports ou plots en caoutchouc, goulotte",
    etapes: [
      "Posez l’unité sur des plots en caoutchouc au sol, ou sur des supports muraux chevillés dans un mur porteur, de niveau.",
      "Respectez les distances de la notice autour de l’appareil (en général 30 cm derrière, 60 cm devant).",
      "Percez le mur avec une légère pente vers l’extérieur, pour que la pluie ne rentre pas.",
      "Passez les deux tubes de cuivre isolés et le câble de liaison entre les deux unités, sans plier les tubes (rayon large, à la main).",
      "Laissez les tubes bouchés et en attente à chaque bout, et protégez le tout dans une goulotte à l’extérieur.",
      "Tirez la ligne électrique dédiée depuis le tableau, avec la section de câble et le disjoncteur indiqués dans la notice.",
    ],
    attention: "Ne raccordez pas les tubes de cuivre et n’ouvrez jamais les vannes de l’unité extérieure : le fluide est sous pression, et cette opération est réservée au frigoriste. Pour l’électricité, coupez le courant au tableau ; en cas de doute, faites faire le raccordement par un électricien.",
  },
  {
    id: "mise-en-service",
    titre: "La mise en service par le professionnel",
    duree: "2 à 3 heures, par le frigoriste",
    outils: "Aucun : c’est lui qui apporte son matériel",
    etapes: [
      "Prenez rendez-vous quand tout le reste est posé : unités fixées, gaines et évacuation testées, liaisons passées, ligne électrique prête.",
      "Le frigoriste raccorde les tubes de cuivre, teste l’étanchéité du circuit puis fait le vide.",
      "Il ouvre les vannes, démarre l’appareil et contrôle les pressions et les températures, en froid et en chaud.",
      "Il vous remet l’attestation de mise en service : gardez-la, elle est demandée pour la garantie.",
      "Vous réglez la télécommande et, s’il y a un zonage, le thermostat de chaque pièce.",
    ],
  },
];

export default function Tutoriels() {
  return (
    <main>
      <h1 className="mt-10 text-3xl font-black">Poser son gainable soi-même</h1>
      <p className="mt-3 text-muted">
        Six étapes, dans l’ordre du chantier. Comptez deux à trois jours à deux. La notice livrée avec votre modèle donne les cotes exactes : en cas de différence, c’est elle qui a raison.
      </p>
      <ol className="mt-6 space-y-1 text-sm font-semibold">
        {TUTORIELS.map((t, i) => <li key={t.id}><a href={`#${t.id}`} className="hover:underline">{i + 1}. {t.titre}</a></li>)}
      </ol>

      {TUTORIELS.map((t, i) => (
        <section key={t.id} id={t.id} className="mt-12 scroll-mt-4 border-t border-line pt-8">
          <h2 className="text-xl font-bold"><span className="text-accent">{i + 1}.</span> {t.titre}</h2>
          <p className="mt-2 text-xs text-muted">Durée : {t.duree} · Matériel : {t.outils}</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
            {t.etapes.map((e) => <li key={e}>{e}</li>)}
          </ol>
          {t.attention && <p className="mt-4 border border-warn p-3 text-sm text-warn">⚠️ {t.attention}</p>}
        </section>
      ))}

      <p className="mt-12 text-sm">
        Une question pendant le chantier ? <a href={`mailto:${BOUTIQUE.contact}`} className="font-semibold hover:underline">Écrivez-nous</a>, avec une photo si possible.
        Pas encore choisi ? <Link href="/gainable#choisir" className="font-semibold hover:underline">Trouvez votre modèle</Link>.
      </p>
    </main>
  );
}
