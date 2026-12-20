export const site = {
  name: "Novus",
  tagline: "Technology Company",
  description:
    "Novus est une société numérique gabonaise fondée en 2025. Nous conçouvons, développons et déployons des solutions numériques et des outils d'automatisation pour moderniser les entreprises, au Gabon et ailleurs.",
  // À compléter : adresse e-mail professionnelle et réseaux sociaux.
  contactEmail: "",
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Notre approche", href: "/approach" },
  { label: "Contact", href: "/contact" },
] as const;

export const products = [
  {
    slug: "mvet",
    name: "Mvet",
    summary:
      "Une plateforme d'agents intelligents conçue pour simplifier les opérations et automatiser les tâches du quotidien.",
    agents: [
      { name: "Ntoma", role: "Agent e-mail" },
      { name: "Nkare", role: "Agent financier" },
      { name: "Ntem", role: "Agent vocal" },
    ],
  },
] as const;

export const legal = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
] as const;