export const fr = {
  meta: {
    title: "Jamono Inc. — IA appliquée, autohébergée.",
    description:
      "Jamono déploie des modules d'IA autohébergés et intègre l'IA dans vos outils existants — pour les organisations qui ne peuvent pas confier leurs données à un tiers.",
  },
  nav: {
    services: "Services",
    approach: "Approche",
    faq: "FAQ",
    contact: "Contact",
    cta: "Réserver un appel",
  },
  hero: {
    badge: "IA appliquée · Québec",
    hooks: [
      {
        setup: "Tout le monde parle d'IA.",
        payoff: "Nous l'intégrons pour vous.",
      },
      {
        setup: "L'IA est sur toutes les lèvres.",
        payoff: "Nous vous la faisons vivre.",
      },
      {
        setup: "Les démos impressionnent.",
        payoff: "Nous, on met en production. Chez vous.",
      },
    ],
    subtitle:
      "Jamono déploie des modules d'IA autohébergés et intègre l'IA dans vos outils existants — pour les organisations qui ne peuvent pas confier leurs données à un tiers.",
    cta_primary: "Réserver un appel",
    cta_secondary: "Voir les services",
    meta: [
      "Modèles ouverts, déployés chez vous",
      "Pensé pour la Loi 25",
      "Service en français et en anglais",
    ],
    status: [
      { k: "modèles", v: "ouverts · chez vous" },
      { k: "données", v: "aucune sortie" },
      { k: "service", v: "FR · EN" },
    ],
  },
  sovereignty: {
    kicker: "Pourquoi autohébergé",
    title: "Le nuage des autres n'est pas un endroit pour vos dossiers.",
    points: [
      {
        icon: "shield",
        title: "Souveraineté des données",
        description:
          "Dossiers clients, contrats, données cliniques : tout est traité sur votre serveur. Le secret professionnel est respecté par conception, pas par promesse.",
      },
      {
        icon: "meter",
        title: "Coûts prévisibles",
        description:
          "Pas de facturation à l'usage qui explose avec l'adoption. Votre matériel, vos modèles, un coût qui ne bouge pas quand vos équipes s'en servent vraiment.",
      },
      {
        icon: "unlock",
        title: "Aucune dépendance",
        description:
          "Modèles ouverts, standards ouverts. Si notre collaboration s'arrête demain, tout continue de fonctionner — et tout vous appartient.",
      },
    ],
    diagram: {
      boundary: "Votre infrastructure",
      docs: "Vos documents",
      model: "Modèle IA",
      server: "Votre serveur",
      cloud: "Nuage tiers",
      blocked: "Aucune donnée ne sort",
    },
  },
  services: {
    kicker: "Services",
    title: "Six façons de mettre l'IA au travail. Chez vous.",
    subtitle: "De l'audit au maintien en condition. Sur devis, sans jargon.",
    deliverables_label: "Livrables",
    items: [
      {
        title: "Audit & feuille de route IA",
        description:
          "On cartographie vos processus, on identifie les cas d'usage à fort retour, et on tranche : autohébergé ou cloud, et dans quel ordre.",
        deliverables:
          "Rapport d'audit · 3 cas d'usage priorisés · architecture recommandée",
      },
      {
        title: "Déploiement d'IA autohébergée",
        description:
          "Une pile IA privée sur votre serveur ou votre cloud privé : modèles ouverts, dimensionnement du matériel, sécurité, sauvegardes.",
        deliverables: "Pile LLM opérationnelle · documentation · plan de sauvegarde",
      },
      {
        title: "Assistant documentaire (RAG)",
        description:
          "Interrogez vos contrats, procédures et dossiers en langage naturel. Index privé, réponses sourcées, rien n'est envoyé à l'extérieur.",
        deliverables: "Assistant connecté à vos documents · réponses citées",
      },
      {
        title: "Automatisation de processus",
        description:
          "Extraction de factures et de formulaires, tri du courriel, comptes rendus de réunions, génération de rapports récurrents.",
        deliverables: "Flux automatisés · gains mesurés sur vos volumes réels",
      },
      {
        title: "Intégration d'API IA",
        description:
          "Quand le cloud est acceptable, on connecte des modèles hébergés à vos applications existantes — proprement, avec des garde-fous.",
        deliverables: "Intégration en production · suivi des coûts et des usages",
      },
      {
        title: "Formation & infogérance",
        description:
          "Vos équipes formées à leurs nouveaux outils, vos modèles maintenus et mis à jour. En français, dans la durée.",
        deliverables: "Formation sur mesure · maintenance · mises à jour de modèles",
      },
    ],
  },
  approach: {
    kicker: "Approche",
    title: "Petit par la taille, précis par méthode.",
    steps: [
      {
        title: "Cadrage",
        description:
          "Un appel pour comprendre votre métier, vos contraintes et ce que l'IA peut — et ne peut pas — vous apporter.",
      },
      {
        title: "Audit & preuve de concept",
        description:
          "On valide le cas d'usage sur vos données réelles, à petite échelle, avant tout engagement important.",
      },
      {
        title: "Déploiement",
        description:
          "Installation dans votre infrastructure, intégration à vos outils, tests avec vos équipes.",
      },
      {
        title: "Transfert & accompagnement",
        description:
          "Documentation, formation, puis un suivi qui garde le système à jour. Vous restez propriétaire de tout.",
      },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "Les questions qu'on nous pose.",
    items: [
      {
        q: "Faut-il acheter un GPU ?",
        a: "Pas toujours. Beaucoup de cas d'usage tournent très bien sur un serveur correct sans GPU dédié. Quand il en faut un, on dimensionne au plus juste — c'est précisément l'objet de l'audit.",
      },
      {
        q: "Est-ce aussi performant que ChatGPT ?",
        a: "Pour un usage généraliste, les grands modèles commerciaux gardent l'avantage. Pour vos tâches précises — vos documents, vos processus, votre vocabulaire — un modèle ouvert bien configuré fait le travail, et vos données restent chez vous.",
      },
      {
        q: "Je n'ai pas de serveur. C'est bloquant ?",
        a: "Non. On peut installer un serveur dans vos locaux, ou déployer sur un cloud privé canadien. « Autohébergé » veut dire sous votre contrôle — pas forcément dans votre placard.",
      },
      {
        q: "Et la Loi 25 dans tout ça ?",
        a: "L'autohébergement simplifie considérablement la question : vos renseignements personnels ne sont pas communiqués à un fournisseur d'IA externe. On documente l'architecture pour appuyer votre dossier de conformité — sans se substituer à un avis juridique.",
      },
      {
        q: "Combien de temps avant un premier résultat ?",
        a: "L'audit prend quelques semaines. Une preuve de concept sur vos données arrive généralement dans les semaines qui suivent — on vise un résultat démontrable rapidement, pas un chantier de dix-huit mois.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Parlons de votre cas d'usage.",
    subtitle:
      "Un projet, une question, un doute sur la faisabilité — écrivez-nous, on vous répond rapidement. Tout mandat est chiffré sur devis, sans engagement.",
    email: "info@jamono.io",
    cta: "Réserver un appel",
    cards: [
      { icon: "home", label: "Données chez vous" },
      { icon: "lang", label: "Français & anglais" },
      { icon: "open", label: "Modèles ouverts" },
      { icon: "hand", label: "Accompagnement humain" },
    ],
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou n'existe plus.",
    back: "Retour à l'accueil",
  },
  footer: {
    tagline: "IA appliquée, autohébergée.",
    values: ["Simplicité d'abord", "Qualité sans compromis", "Proximité client"],
    rights: "Tous droits réservés.",
  },
};

export type Translations = typeof fr;
