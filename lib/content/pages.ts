export type Product = {
  name: string;
  role: string;
  summary: string;
  problem: string;
  features: string[];
  audience: string;
  url: string; // À compléter : lien vers le site ou la plateforme
};

// À valider : textes génériques, à remplacer par les informations confirmées.
export const mvet: Product = {
  name: "Mvet",
  role: "Plateforme d’agents intelligents",
  summary:
    "Une plateforme d’agents intelligents conçue pour simplifier les opérations et automatiser les tâches du quotidien.",
  problem:
    "Les tâches répétitives absorbent le temps des équipes et freinent les opérations.",
  features: [
    "Agents spécialisés par domaine",
    "Automatisation des tâches du quotidien",
    "Architecture évolutive",
  ],
  audience: "Entreprises et professionnels.",
  url: "",
};

export const agents: Product[] = [
  {
    name: "Ntoma",
    role: "Agent e-mail",
    summary: "L’agent de l’écosystème Mvet dédié à la messagerie.",
    problem: "Le temps perdu à trier, rédiger et suivre les e-mails.",
    features: [
      "Tri et priorisation des messages",
      "Aide à la rédaction de réponses",
      "Suivi des échanges",
    ],
    audience: "Entreprises et professionnels.",
    url: "",
  },
  {
    name: "Nkare",
    role: "Agent financier",
    summary: "L’agent de l’écosystème Mvet dédié aux opérations financières.",
    problem: "La complexité du suivi financier au quotidien.",
    features: [
      "Suivi des opérations",
      "Aide à la décision",
      "Automatisation des tâches financières",
    ],
    audience: "Entreprises et professionnels.",
    url: "",
  },
  {
    name: "Ntem",
    role: "Agent vocal",
    summary: "L’agent de l’écosystème Mvet dédié à la voix.",
    problem: "Les interactions vocales qui mobilisent des équipes entières.",
    features: [
      "Interaction vocale naturelle",
      "Prise en charge des demandes",
      "Intégration à l’écosystème Mvet",
    ],
    audience: "Entreprises et particuliers.",
    url: "",
  },
];

export const techDomains = [
  {
    name: "Intelligence artificielle et automatisation",
    text: "Des systèmes qui prennent en charge les tâches répétitives et assistent la décision.",
  },
  {
    name: "Développement logiciel et applications",
    text: "Des applications web et mobiles conçues pour durer.",
  },
  {
    name: "Solutions numériques pour les entreprises",
    text: "Des outils adaptés aux processus réels des organisations.",
  },
  {
    name: "Innovation et recherche",
    text: "L’exploration de nouvelles possibilités technologiques.",
  },
];

export const values = [
  { name: "Innovation", text: "Explorer de nouvelles façons de résoudre de vrais problèmes." },
  { name: "Excellence", text: "Exiger la précision dans la conception comme dans l’exécution." },
  { name: "Utilité", text: "Concevoir ce qui sert réellement, pas ce qui impressionne." },
  { name: "Responsabilité", text: "Construire des technologies fiables et respectueuses de leurs utilisateurs." },
  { name: "Évolution", text: "Faire évoluer les solutions avec les besoins." },
];

export const processSteps = [
  { name: "Analyse des besoins", text: "Comprendre le contexte, les usages et les contraintes avant toute décision." },
  { name: "Recherche et conception", text: "Explorer les options, définir l’expérience et valider la direction." },
  { name: "Architecture technique", text: "Choisir des fondations solides, sobres et évolutives." },
  { name: "Développement", text: "Construire par itérations, avec un code lisible et maintenable." },
  { name: "Tests et validation", text: "Vérifier la qualité, la performance et la sécurité avant chaque mise en ligne." },
  { name: "Déploiement", text: "Mettre en production de façon maîtrisée et reproductible." },
  { name: "Suivi et amélioration continue", text: "Mesurer, corriger et faire évoluer dans la durée." },
];