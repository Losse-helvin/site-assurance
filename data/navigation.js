export const navigation = [
  {
    label: 'Assurances à comparer',
    href: '/assurances',
    description: 'Explorer les solutions par grands besoins professionnels.',
    groups: [
      { title: 'Activité professionnelle', links: [
        ['Responsabilité civile professionnelle', '/assurances/rc-pro'],
        ['Multirisque professionnelle', '/assurances/multirisque-pro'],
        ['Locaux professionnels', '/assurances/multirisque-pro/locaux-professionnels'],
        ['Construction', '/assurances/construction'],
        ['Véhicules professionnels', '/assurances/vehicules-pro'],
        ['Cyberassurance', '/assurances/cyber'],
        ['Protection juridique professionnelle', '/assurances/protection-juridique']
      ]},
      { title: 'Protection sociale', links: [
        ['Protection sociale des TNS', '/assurances/sante-prevoyance'],
        ['Santé des indépendants', '/assurances/sante-prevoyance/sante-independants'],
        ['Protection collective', '/assurances/sante-prevoyance/protection-sociale-collective'],
        ['Mutuelle collective', '/assurances/sante-prevoyance/mutuelle-collective']
      ]},
      { title: 'Épargne et retraite', links: [
        ['Épargne, retraite et patrimoine', '/assurances/epargne-retraite'],
        ['PER individuel', '/assurances/epargne-retraite/per-individuel'],
        ['Gestion de patrimoine dirigeant', '/assurances/epargne-retraite/gestion-patrimoine-dirigeants']
      ]}
    ]
  },
  {
    label: 'Votre métier', href: '/metiers', description: 'Parcourir les assurances selon votre secteur.',
    groups: [
      { title: 'Activités fréquentes', links: [
        ['Bâtiment et travaux publics', '/metiers/btp'], ['Commerce de proximité', '/metiers/commerces'],
        ['Hôtellerie et restauration', '/metiers/hotellerie-restauration'], ['Santé et professions libérales', '/metiers/sante-professions-liberales'],
        ['Services, conseil et numérique', '/metiers/services-conseil'], ['Agriculture', '/metiers/agriculture']
      ]},
      { title: 'Autres secteurs', links: [
        ['Industrie', '/metiers/industrie'], ['Immobilier', '/metiers/immobilier'],
        ['Transport et logistique', '/metiers/transport-logistique'], ['Associations', '/metiers/associations'],
        ['Voir tous les métiers', '/metiers']
      ]}
    ]
  },
  {
    label: 'Votre entreprise', href: '/entreprises', description: 'Des entrées par profil et taille d’entreprise.',
    groups: [{ title: 'Choisir un profil', links: [
      ['Micro-entrepreneurs et freelances', '/entreprises/micro-entrepreneurs'],
      ['Créer mon entreprise', '/entreprises/creation-entreprise'],
      ['TPE et PME', '/entreprises/tpe-pme'],
      ['ETI et grandes entreprises', '/entreprises/eti-grandes-entreprises']
    ]}]
  },
  {
    label: 'Votre besoin', href: '/besoins', description: 'Accéder au parcours qui correspond à votre situation.',
    groups: [{ title: 'Situations professionnelles', links: [
      ['Assurer mon entreprise', '/assurances/activite-professionnelle'],
      ['Assurer mes locaux', '/assurances/multirisque-pro/locaux-professionnels'],
      ['Changer d’assurance', '/besoins/changer-assurance-professionnelle'],
      ['Renouveler mon assurance', '/besoins/renouvellement-assurance-professionnelle'],
      ['Assurance après résiliation', '/besoins/assurance-apres-resiliation'],
      ['Diagnostic des besoins', '/contact/diagnostic-assurances']
    ]}]
  },
  {
    label: 'Conseils', href: '/conseils', description: 'Comprendre les démarches et les critères à comparer.',
    groups: [{ title: 'Guides et ressources', links: [
      ['Assurances obligatoires', '/conseils/assurances-obligatoires'],
      ['Prix d’une assurance professionnelle', '/conseils/prix-assurance-pro'],
      ['RC Pro ou multirisque ?', '/conseils/rc-pro-ou-multirisque'],
      ['FAQ assurance professionnelle', '/conseils/faq'],
      ['Glossaire', '/conseils/glossaire']
    ]}]
  }
];
