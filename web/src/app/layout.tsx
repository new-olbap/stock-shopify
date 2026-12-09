import type { Metadata, Viewport } from "next";
import { NOM } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${NOM} — Mettre à jour le stock Shopify depuis le fichier fournisseur`,
  description: "Mise à jour du stock Shopify en 2 minutes : déposez le fichier de stock de votre fournisseur (Excel ou CSV) et récupérez le fichier d'import d'inventaire Shopify. Ruptures et retours en stock signalés, sans rien installer.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
