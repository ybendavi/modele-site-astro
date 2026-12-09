// Tout ce qui change sans toucher au design se règle ici.
export const site = {
  name: 'Camille Exemple',
  role: 'Développeur automatisation freelance',
  tagline: "J'automatise les tâches répétitives des PME, avec n8n, leurs outils et l'IA.",
  city: 'Lyon',
  region: 'Auvergne-Rhône-Alpes',

  // Contact. L'adresse mail n'est affichée que dans les mentions légales, pour éviter le spam.
  email: 'contact@exemple.fr',
  phone: '', // ex. '06 12 34 56 78' ; vide = non affiché
  bookingUrl: '', // lien de prise de rendez-vous (Cal.com, Calendly…) ; vide = le bouton ouvre un mail
  linkedin: '', // URL du profil ; vide = non affiché

  // Mesure d'audience Umami (sans cookie). Vide = aucune mesure, aucun script.
  umami: { src: '', websiteId: '' }, // ex. { src: 'https://stats.exemple.fr/script.js', websiteId: 'xxxx-xxxx' }

  // Photo : déposer public/portrait.jpg (carrée, 800 px, moins de 100 Ko) puis passer à true.
  hasPhoto: false,

  // Citation d'un client, s'il l'accepte : { text: '…', author: 'Prénom Nom, fonction' }
  quote: null as null | { text: string; author: string },

  // Mentions légales. Tant qu'un champ est vide, la page affiche « à compléter » et le déploiement refuse de partir.
  legal: {
    siret: '',
    address: '',
    host: '', // nom, adresse et téléphone de l'hébergeur
  },
};

export const cta = {
  label: 'En parler 20 minutes',
  href:
    site.bookingUrl ||
    `mailto:${site.email}?subject=${encodeURIComponent('20 minutes pour parler automatisation')}`,
};
