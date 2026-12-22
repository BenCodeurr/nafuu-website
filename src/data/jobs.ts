/** Open roles. Facts come from the published offer; do not invent salary, headcount, or extra posts. */

export const operationsAssistant = {
  id: "assistant-operations",
  title: "Assistant.e aux Opérations",
  headline: "On cherche notre tour de contrôle.",
  description:
    "CDD : Nafuu recrute un.e Assistant.e aux Opérations pour coordonner commandes, restaurants et livreurs. Envoyez CV et message avant le 3 janvier 2027.",
  company: "Nafuu",
  location: "Bunia, République démocratique du Congo",
  locationShort: "Bunia",
  region: "Ituri",
  contract: "CDD",
  workplace: "Hybride",
  department: "Opérations",
  reportsTo: "Direction Générale",
  deadline: "2027-01-03T23:59:59+02:00",
  deadlineLabel: "3 janvier 2027",
  email: "contact@nafuudelivery.com",
  subject: "Candidature – Assistant.e aux Opérations – Nafuu Delivery",
  about: [
    "Nafuu est une plateforme de livraison de repas qui connecte les clients aux restaurants et facilite la livraison de leurs commandes. Notre ambition est de rendre les repas plus faciles à découvrir, plus rapides à commander et plus simples à recevoir.",
    "Dans le cadre du développement de nos activités, nous recherchons un.e Assistant.e aux Opérations dynamique, organisé.e et orienté.e solutions pour assurer le bon déroulement de nos opérations quotidiennes.",
  ],
  mission:
    "Assurer la coordination et le suivi des opérations quotidiennes de Nafuu, en veillant à ce que chaque commande soit correctement traitée, préparée et livrée dans les meilleurs délais.",
  missionNote:
    "L’Assistant.e aux Opérations joue un rôle central dans la coordination entre les clients, les restaurants partenaires et les livreurs.",
  responsibilities: [
    {
      title: "Gestion et suivi des commandes",
      items: [
        "Superviser les commandes reçues sur la plateforme.",
        "Veiller à ce que les restaurants acceptent et préparent les commandes dans les délais.",
        "Assurer le suivi des commandes jusqu’à leur livraison.",
        "Identifier et résoudre rapidement les commandes en retard ou bloquées.",
        "Gérer les annulations et les incidents liés aux commandes.",
      ],
    },
    {
      title: "Coordination des livreurs",
      items: [
        "Coordonner l’affectation des livreurs aux commandes.",
        "Vérifier leur disponibilité et leur réactivité.",
        "Assurer le suivi des livraisons en cours.",
        "Communiquer avec les livreurs pour résoudre les difficultés rencontrées.",
        "Suivre la ponctualité et la qualité du service des livreurs.",
      ],
    },
    {
      title: "Gestion des restaurants partenaires",
      items: [
        "Maintenir une communication régulière avec les restaurants partenaires.",
        "Accompagner les restaurants dans l’utilisation de leur application.",
        "Vérifier la disponibilité des restaurants et la mise à jour de leurs menus.",
        "Identifier les problèmes opérationnels rencontrés par les partenaires.",
        "Assurer le suivi de la qualité du service offert par les restaurants.",
      ],
    },
    {
      title: "Service client",
      items: [
        "Répondre aux demandes des clients par téléphone et WhatsApp.",
        "Informer les clients sur l’état de leurs commandes.",
        "Traiter les réclamations et trouver des solutions adaptées.",
        "Remonter les problèmes récurrents à la Direction.",
        "Contribuer à améliorer l’expérience client.",
      ],
    },
    {
      title: "Suivi et reporting",
      items: [
        "Collecter et analyser les données opérationnelles quotidiennes.",
        "Suivre les commandes livrées, annulées et en attente.",
        "Identifier les difficultés récurrentes dans les opérations.",
        "Préparer un rapport opérationnel quotidien.",
        "Proposer des améliorations pour optimiser les processus de livraison.",
      ],
    },
  ],
  profile: [
    "Être titulaire au minimum d’un diplôme d’État (un diplôme universitaire constitue un avantage).",
    "Avoir une bonne capacité d’organisation et de gestion des priorités.",
    "Être à l’aise avec les outils numériques, les applications mobiles et les outils informatiques.",
    "Avoir de bonnes capacités de communication orale et écrite.",
    "Être capable de travailler sous pression et de gérer plusieurs situations simultanément.",
    "Faire preuve d’autonomie, de réactivité et d’esprit d’initiative.",
    "Avoir un bon sens du service client et de la résolution de problèmes.",
    "Être disponible et flexible selon les besoins opérationnels.",
  ],
  assets: [
    "Une expérience dans la livraison, la logistique, le service client ou la gestion des opérations.",
    "Une expérience dans une startup ou une entreprise de services.",
    "Une bonne connaissance de la ville.",
  ],
  kpis: [
    "Taux de commandes livrées avec succès.",
    "Temps moyen entre la commande et la livraison.",
    "Nombre de commandes annulées pour des raisons opérationnelles.",
    "Taux de résolution des réclamations clients.",
    "Qualité de la coordination avec les restaurants et les livreurs.",
    "Régularité et qualité des rapports quotidiens.",
  ],
  qualities: [
    { title: "Proactivité", text: "Anticiper les problèmes plutôt que simplement les signaler." },
    { title: "Responsabilité", text: "Prendre en charge les problèmes jusqu’à leur résolution." },
    { title: "Rigueur", text: "Assurer un suivi précis de chaque commande." },
    { title: "Réactivité", text: "Agir rapidement face aux imprévus." },
    { title: "Esprit d’équipe", text: "Collaborer efficacement avec les différents acteurs de Nafuu." },
  ],
  offer: [
    "Un travail hybride\u00a0: au bureau ou à la maison.",
    "L’opportunité de rejoindre une startup en pleine croissance.",
    "Un environnement de travail dynamique et entrepreneurial.",
    "La possibilité de contribuer directement au développement d’un nouveau service.",
    "Des opportunités d’apprentissage et d’évolution professionnelle.",
  ],
} as const;

/** Every open role. Each gets its own page at /careers/<id>, so never change the id of a published one.
    Its link preview is made by brand/og-heroes.mjs: run that after adding a job or changing its headline or deadline. */
export const jobs = [operationsAssistant];
export type Job = (typeof jobs)[number];
export const jobPath = (job: Job) => `/careers/${job.id}`;
