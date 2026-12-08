import type { Metadata, Viewport } from "next";
import { NOM } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${NOM} — Le stock de votre fournisseur dans Shopify`,
  description: "Déposez le fichier de stock de votre fournisseur, récupérez un fichier qui met votre boutique Shopify à jour. Sans rien installer.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
