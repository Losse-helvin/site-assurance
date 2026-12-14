// Source structurée : feuille 1 du classeur Arborescence mini site assurance.xlsx.
// indexApproved reste false après synchronisation; toute activation SEO nécessite validation par route.
export const pages = [
  {
    "id": "home",
    "path": "/",
    "trail": [
      "Accueil"
    ],
    "title": "Accueil",
    "section": "Accueil",
    "priority": "P1",
    "type": "Accueil",
    "objective": "Comparateur Pro : acquisition SEA/SEO, entrées par assurance, métier, entreprise et besoin ; mise en relation avec les assureurs partenaires. Raccourcis et diagnostic de besoins.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assurances",
    "path": "/assurances",
    "trail": [
      "Assurances à comparer"
    ],
    "title": "Assurances à comparer",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Catégories d’assurances à comparer ; orientation vers les LP de génération de demandes et les assureurs partenaires.",
    "cta": "Découvrir les offres",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assurances/activite-professionnelle",
    "path": "/assurances/activite-professionnelle",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle"
    ],
    "title": "Assurances de l’activité professionnelle",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page univers",
    "objective": "Orienter les entreprises vers les assurances de leurs responsabilités, biens, véhicules, projets et risques professionnels.",
    "cta": "Découvrir les offres",
    "seaUrl": null,
    "integration": "Page d’orientation vers les LP produits existantes ; accès direct depuis le méga-menu.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Conserver les URL SEA et éviter les clics supplémentaires ; liens directs vers les LP pertinentes.",
    "indexApproved": false
  },
  {
    "id": "assurances/rc-pro",
    "path": "/assurances/rc-pro",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Responsabilité civile professionnelle"
    ],
    "title": "Responsabilité civile professionnelle",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "RC pro, exploitation et dommages aux tiers",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/rc-pro/rc-exploitation",
    "path": "/assurances/rc-pro/rc-exploitation",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Responsabilité civile professionnelle",
      "RC exploitation"
    ],
    "title": "RC exploitation",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/rc-pro/rc-dirigeants",
    "path": "/assurances/rc-pro/rc-dirigeants",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Responsabilité civile professionnelle",
      "RC des dirigeants"
    ],
    "title": "RC des dirigeants",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/rc-pro/rc-medicale",
    "path": "/assurances/rc-pro/rc-medicale",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Responsabilité civile professionnelle",
      "Responsabilité civile médicale"
    ],
    "title": "Responsabilité civile médicale",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro",
    "path": "/assurances/multirisque-pro",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Multirisque professionnelle"
    ],
    "title": "Multirisque professionnelle",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Couverture globale de l’activité : responsabilité civile, biens, équipements, pertes d’exploitation selon les offres ; lien vers l’assurance des locaux pour un besoin ciblé.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/perte-exploitation",
    "path": "/assurances/multirisque-pro/perte-exploitation",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Multirisque professionnelle",
      "Perte d’exploitation"
    ],
    "title": "Perte d’exploitation",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/materiel-marchandises",
    "path": "/assurances/multirisque-pro/materiel-marchandises",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Multirisque professionnelle",
      "Matériel et marchandises"
    ],
    "title": "Matériel et marchandises",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/locaux-professionnels",
    "path": "/assurances/multirisque-pro/locaux-professionnels",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance des locaux professionnels"
    ],
    "title": "Assurance des locaux professionnels",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Page d’orientation des propriétaires et locataires vers les quatre types de locaux : local commercial, entrepôt, usine et bureaux ; qualification du besoin et mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée aux locaux si disponible ; sinon orienter vers les partenaires adaptés. Maillage réciproque avec la multirisque pro.",
    "matchStatus": "LP à identifier",
    "seoNote": "Distinguer les intentions SEA/SEO et le besoin du prospect ; conserver l’URL proposée et les URL SEA existantes.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/locaux-professionnels/local-commercial",
    "path": "/assurances/multirisque-pro/locaux-professionnels/local-commercial",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance des locaux professionnels",
      "Assurance local commercial"
    ],
    "title": "Assurance local commercial",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / LP de lead",
    "objective": "Boutiques et points de vente : bâtiment, vitrine, incendie, vol et marchandises selon les offres.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP dédiée si disponible ; sinon mutualiser le formulaire avec type de local prérempli : Local commercial.",
    "matchStatus": "LP à identifier",
    "seoNote": "Vérifier l’adéquation SEA/SEO du contenu, la qualification du risque, les critères d’acceptation et le routage vers les partenaires.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/locaux-professionnels/entrepot",
    "path": "/assurances/multirisque-pro/locaux-professionnels/entrepot",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance des locaux professionnels",
      "Assurance entrepôt"
    ],
    "title": "Assurance entrepôt",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / LP de lead",
    "objective": "Entrepôts et plateformes logistiques : bâtiment, stocks, incendie et risques associés selon les offres.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP dédiée si disponible ; sinon mutualiser le formulaire avec type de local prérempli : Entrepôt.",
    "matchStatus": "LP à identifier",
    "seoNote": "Vérifier l’adéquation SEA/SEO du contenu, la qualification du risque, les critères d’acceptation et le routage vers les partenaires.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/locaux-professionnels/usine-locaux-industriels",
    "path": "/assurances/multirisque-pro/locaux-professionnels/usine-locaux-industriels",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance des locaux professionnels",
      "Assurance usine et locaux industriels"
    ],
    "title": "Assurance usine et locaux industriels",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Sites de production et bâtiments industriels : équipements, incendie, machines et pertes d’exploitation selon les offres.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP dédiée si disponible ; sinon mutualiser le formulaire avec type de local prérempli : Usine / local industriel.",
    "matchStatus": "LP à identifier",
    "seoNote": "Vérifier l’adéquation SEA/SEO du contenu, la qualification du risque, les critères d’acceptation et le routage vers les partenaires.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/locaux-professionnels/bureaux",
    "path": "/assurances/multirisque-pro/locaux-professionnels/bureaux",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance des locaux professionnels",
      "Assurance bureaux"
    ],
    "title": "Assurance bureaux",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / LP de lead",
    "objective": "Cabinets, agences et bureaux : locaux, mobilier, informatique et dégâts des eaux selon les offres.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP dédiée si disponible ; sinon mutualiser le formulaire avec type de local prérempli : Bureaux.",
    "matchStatus": "LP à identifier",
    "seoNote": "Vérifier l’adéquation SEA/SEO du contenu, la qualification du risque, les critères d’acceptation et le routage vers les partenaires.",
    "indexApproved": false
  },
  {
    "id": "assurances/multirisque-pro/locaux-professionnels/pno-professionnel",
    "path": "/assurances/multirisque-pro/locaux-professionnels/pno-professionnel",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance des locaux professionnels",
      "Assurance propriétaire non occupant (PNO professionnel)"
    ],
    "title": "Assurance propriétaire non occupant (PNO professionnel)",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Qualifier le propriétaire bailleur non occupant, le type de local et l’usage ; offre à confirmer auprès des partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "assurances/construction",
    "path": "/assurances/construction",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance construction"
    ],
    "title": "Assurance construction",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Risques spécifiques aux travaux et chantiers",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/construction/decennale",
    "path": "/assurances/construction/decennale",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance construction",
      "Assurance décennale"
    ],
    "title": "Assurance décennale",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/construction/tous-risques-chantier",
    "path": "/assurances/construction/tous-risques-chantier",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance construction",
      "Tous risques chantier"
    ],
    "title": "Tous risques chantier",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/construction/dommages-ouvrage",
    "path": "/assurances/construction/dommages-ouvrage",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance construction",
      "Dommages-ouvrage"
    ],
    "title": "Dommages-ouvrage",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/vehicules-pro",
    "path": "/assurances/vehicules-pro",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance véhicules professionnels"
    ],
    "title": "Assurance véhicules professionnels",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Mobilité d’entreprise, utilitaires et flottes",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/vehicules-pro/auto-utilitaire",
    "path": "/assurances/vehicules-pro/auto-utilitaire",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance véhicules professionnels",
      "Auto et utilitaire professionnel"
    ],
    "title": "Auto et utilitaire professionnel",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/vehicules-pro/flotte-automobile",
    "path": "/assurances/vehicules-pro/flotte-automobile",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance véhicules professionnels",
      "Flotte automobile"
    ],
    "title": "Flotte automobile",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/vehicules-pro/marchandises-transportees",
    "path": "/assurances/vehicules-pro/marchandises-transportees",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Assurance véhicules professionnels",
      "Marchandises transportées"
    ],
    "title": "Marchandises transportées",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/cyber",
    "path": "/assurances/cyber",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Cyberassurance"
    ],
    "title": "Cyberassurance",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Cyberattaques, incidents numériques et continuité",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/protection-juridique",
    "path": "/assurances/protection-juridique",
    "trail": [
      "Assurances à comparer",
      "Assurances de l’activité professionnelle",
      "Protection juridique professionnelle"
    ],
    "title": "Protection juridique professionnelle",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Prévention, assistance et litiges professionnels",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/protection-sociale",
    "path": "/assurances/protection-sociale",
    "trail": [
      "Assurances à comparer",
      "Protection sociale"
    ],
    "title": "Protection sociale",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page univers",
    "objective": "Distinguer protection individuelle des TNS et protection collective des salariés ; orienter vers les LP SEA existantes.",
    "cta": "Découvrir les offres",
    "seaUrl": null,
    "integration": "Page d’orientation vers les LP produits existantes ; accès direct depuis le méga-menu.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Conserver les URL SEA et éviter les clics supplémentaires ; liens directs vers les LP pertinentes.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance",
    "path": "/assurances/sante-prevoyance",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale individuelle (TNS)"
    ],
    "title": "Protection sociale individuelle (TNS)",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Protection sociale individuelle : santé, prévoyance et loi Madelin des indépendants ; orienter vers la LP TNS existante.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Accès direct à la LP individuelle TNS déjà renseignée sur la ligne Loi Madelin ; aucune nouvelle URL SEA à créer.",
    "matchStatus": "LP associée – à valider",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/loi-madelin",
    "path": "/assurances/sante-prevoyance/loi-madelin",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale individuelle (TNS)",
      "Loi Madelin – protection sociale des TNS"
    ],
    "title": "Loi Madelin – protection sociale des TNS",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Guide",
    "objective": "Expliquer le dispositif Madelin, la santé et la prévoyance des TNS, les conditions et plafonds de déductibilité, et le lien avec le PER individuel.",
    "cta": "Découvrir les offres TNS",
    "seaUrl": "https://www.comparateurpro.fr/assurance-tns-pro-v2-adw?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories",
    "integration": "Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres.",
    "matchStatus": "LP fournie – à valider",
    "seoNote": "Vérifier le formulaire, l’information sur les destinataires, le cadre de transmission des données, le tracking SEA et le routage des leads.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/sante-independants",
    "path": "/assurances/sante-prevoyance/sante-independants",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale individuelle (TNS)",
      "Santé des indépendants"
    ],
    "title": "Santé des indépendants",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Garanties santé des indépendants, conditions et éligibilité au dispositif Madelin.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Orienter le CTA vers la LP Protection sociale individuelle (TNS) si son contenu couvre le besoin.",
    "matchStatus": "LP associée – à valider",
    "seoNote": "Éviter une duplication ; vérifier les garanties réellement proposées sur la LP.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/prevoyance-independants",
    "path": "/assurances/sante-prevoyance/prevoyance-independants",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale individuelle (TNS)",
      "Prévoyance des indépendants"
    ],
    "title": "Prévoyance des indépendants",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Garanties prévoyance des indépendants, conditions et éligibilité au dispositif Madelin.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Orienter le CTA vers la LP Protection sociale individuelle (TNS) si son contenu couvre le besoin.",
    "matchStatus": "LP associée – à valider",
    "seoNote": "Éviter une duplication ; vérifier les garanties réellement proposées sur la LP.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/prevoyance-dirigeant",
    "path": "/assurances/sante-prevoyance/prevoyance-dirigeant",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale individuelle (TNS)",
      "Prévoyance du dirigeant"
    ],
    "title": "Prévoyance du dirigeant",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Qualifier le statut du dirigeant et ses besoins de protection ; distinguer la prévoyance TNS et les autres statuts selon offres.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/protection-sociale-collective",
    "path": "/assurances/sante-prevoyance/protection-sociale-collective",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale collective"
    ],
    "title": "Protection sociale collective",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page catégorie / LP de lead",
    "objective": "Protection sociale des salariés et des entreprises : santé et prévoyance collective, selon l’offre.",
    "cta": "Demander des devis",
    "seaUrl": "https://www.comparateurpro.fr/protection-sociale-collective/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories",
    "integration": "Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres.",
    "matchStatus": "LP fournie – à valider",
    "seoNote": "Vérifier le formulaire, l’information sur les destinataires, le cadre de transmission des données, le tracking SEA et le routage des leads.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/mutuelle-collective",
    "path": "/assurances/sante-prevoyance/mutuelle-collective",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale collective",
      "Mutuelle collective"
    ],
    "title": "Mutuelle collective",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Orienter le CTA vers la LP Protection sociale collective si son contenu couvre le besoin.",
    "matchStatus": "LP associée – à valider",
    "seoNote": "Éviter une duplication ; vérifier les garanties réellement proposées sur la LP.",
    "indexApproved": false
  },
  {
    "id": "assurances/sante-prevoyance/prevoyance-collective",
    "path": "/assurances/sante-prevoyance/prevoyance-collective",
    "trail": [
      "Assurances à comparer",
      "Protection sociale",
      "Protection sociale collective",
      "Prévoyance collective"
    ],
    "title": "Prévoyance collective",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Orienter le CTA vers la LP Protection sociale collective si son contenu couvre le besoin.",
    "matchStatus": "LP associée – à valider",
    "seoNote": "Éviter une duplication ; vérifier les garanties réellement proposées sur la LP.",
    "indexApproved": false
  },
  {
    "id": "assurances/epargne-retraite",
    "path": "/assurances/epargne-retraite",
    "trail": [
      "Assurances à comparer",
      "Épargne, retraite et patrimoine"
    ],
    "title": "Épargne, retraite et patrimoine",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page univers",
    "objective": "Solutions de retraite, épargne et gestion du patrimoine pour les dirigeants et leurs équipes",
    "cta": "Découvrir les solutions",
    "seaUrl": null,
    "integration": "Page d’orientation vers les offres PER, épargne et patrimoine ; accès direct depuis le méga-menu.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Conserver l’URL proposée et les liens vers les LP lorsque disponibles.",
    "indexApproved": false
  },
  {
    "id": "assurances/epargne-retraite/retraite-dirigeant",
    "path": "/assurances/epargne-retraite/retraite-dirigeant",
    "trail": [
      "Assurances à comparer",
      "Épargne, retraite et patrimoine",
      "Retraite du dirigeant"
    ],
    "title": "Retraite du dirigeant",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Guide",
    "objective": "Panorama des solutions de retraite du dirigeant et orientation vers le PER individuel selon son statut",
    "cta": "Découvrir le PER individuel",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assurances/epargne-retraite/per-individuel",
    "path": "/assurances/epargne-retraite/per-individuel",
    "trail": [
      "Assurances à comparer",
      "Épargne, retraite et patrimoine",
      "Retraite individuelle (PERin)"
    ],
    "title": "Retraite individuelle (PERin)",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / LP de lead",
    "objective": "Préparer sa retraite : PER individuel, versements, fiscalité et sorties ; distinguer les anciens contrats retraite Madelin et les possibilités de transfert.",
    "cta": "Demander un rendez-vous",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/epargne-retraite/gestion-patrimoine-dirigeants",
    "path": "/assurances/epargne-retraite/gestion-patrimoine-dirigeants",
    "trail": [
      "Assurances à comparer",
      "Épargne, retraite et patrimoine",
      "Gestion de patrimoine des dirigeants"
    ],
    "title": "Gestion de patrimoine des dirigeants",
    "section": "Assurances à comparer",
    "priority": "P1",
    "type": "Page offre / mise en relation",
    "objective": "Présentation des besoins patrimoniaux du dirigeant et mise en relation avec un partenaire compétent, si disponible.",
    "cta": "Être mis en relation",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/epargne-retraite/epargne-salariale",
    "path": "/assurances/epargne-retraite/epargne-salariale",
    "trail": [
      "Assurances à comparer",
      "Épargne, retraite et patrimoine",
      "Épargne salariale"
    ],
    "title": "Épargne salariale",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "assurances/epargne-retraite/retraite-collective",
    "path": "/assurances/epargne-retraite/retraite-collective",
    "trail": [
      "Assurances à comparer",
      "Épargne, retraite et patrimoine",
      "Retraite collective"
    ],
    "title": "Retraite collective",
    "section": "Assurances à comparer",
    "priority": "P2",
    "type": "Page offre / LP de lead",
    "objective": "Solutions de retraite collective d’entreprise selon offres partenaires et critères d’éligibilité.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers",
    "path": "/metiers",
    "trail": [
      "Votre métier"
    ],
    "title": "Votre métier",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Accès aux LP par secteur d’activité et aux partenaires susceptibles de répondre au besoin.",
    "cta": "Trouver des offres adaptées",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "metiers/btp",
    "path": "/metiers/btp",
    "trail": [
      "Votre métier",
      "Bâtiment et travaux publics"
    ],
    "title": "Bâtiment et travaux publics",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Artisans, constructeurs et entreprises du BTP ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/btp/plombier",
    "path": "/metiers/btp/plombier",
    "trail": [
      "Votre métier",
      "Bâtiment et travaux publics",
      "Plombier-chauffagiste"
    ],
    "title": "Plombier-chauffagiste",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/btp/electricien",
    "path": "/metiers/btp/electricien",
    "trail": [
      "Votre métier",
      "Bâtiment et travaux publics",
      "Électricien"
    ],
    "title": "Électricien",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/btp/macon",
    "path": "/metiers/btp/macon",
    "trail": [
      "Votre métier",
      "Bâtiment et travaux publics",
      "Maçon"
    ],
    "title": "Maçon",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/btp/peintre",
    "path": "/metiers/btp/peintre",
    "trail": [
      "Votre métier",
      "Bâtiment et travaux publics",
      "Peintre"
    ],
    "title": "Peintre",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/commerces",
    "path": "/metiers/commerces",
    "trail": [
      "Votre métier",
      "Commerce de proximité"
    ],
    "title": "Commerce de proximité",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Commerces, boutiques et points de vente ; orientation vers les offres des assureurs partenaires ; lien vers Assurance local commercial.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/commerces/boulangerie",
    "path": "/metiers/commerces/boulangerie",
    "trail": [
      "Votre métier",
      "Commerce de proximité",
      "Boulangerie-pâtisserie"
    ],
    "title": "Boulangerie-pâtisserie",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/commerces/commerce-alimentaire",
    "path": "/metiers/commerces/commerce-alimentaire",
    "trail": [
      "Votre métier",
      "Commerce de proximité",
      "Commerce alimentaire"
    ],
    "title": "Commerce alimentaire",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/commerce-de-gros",
    "path": "/metiers/commerce-de-gros",
    "trail": [
      "Votre métier",
      "Commerce de gros et distribution B2B"
    ],
    "title": "Commerce de gros et distribution B2B",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Grossistes, distributeurs, importateurs et négociants : entrepôts, stocks, marchandises transportées, RC après livraison et pertes d’exploitation. ; orientation vers les offres des assureurs partenaires ; lien vers Assurance entrepôt.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP Commerce de gros si disponible ; sinon orienter vers les LP produits.",
    "matchStatus": "LP à identifier",
    "seoNote": "Vérifier l’offre, le ciblage B2B et les parcours SEA avant de prioriser la page.",
    "indexApproved": false
  },
  {
    "id": "metiers/hotellerie-restauration",
    "path": "/metiers/hotellerie-restauration",
    "trail": [
      "Votre métier",
      "Hôtellerie et restauration"
    ],
    "title": "Hôtellerie et restauration",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Cafés, hôtels, restaurants et traiteurs ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/hotellerie-restauration/restaurant",
    "path": "/metiers/hotellerie-restauration/restaurant",
    "trail": [
      "Votre métier",
      "Hôtellerie et restauration",
      "Restaurant"
    ],
    "title": "Restaurant",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/hotellerie-restauration/hotel",
    "path": "/metiers/hotellerie-restauration/hotel",
    "trail": [
      "Votre métier",
      "Hôtellerie et restauration",
      "Hôtel"
    ],
    "title": "Hôtel",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/artisanat",
    "path": "/metiers/artisanat",
    "trail": [
      "Votre métier",
      "Artisanat"
    ],
    "title": "Artisanat",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Ateliers, métiers artisanaux et équipements ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/artisanat/coiffure-esthetique",
    "path": "/metiers/artisanat/coiffure-esthetique",
    "trail": [
      "Votre métier",
      "Artisanat",
      "Coiffure et esthétique"
    ],
    "title": "Coiffure et esthétique",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/industrie",
    "path": "/metiers/industrie",
    "trail": [
      "Votre métier",
      "Industrie"
    ],
    "title": "Industrie",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Entreprises industrielles et manufacturières : sites de production, bris de machines, stocks, pertes d’exploitation, RC et cyberrisques ; orientation vers les offres des assureurs partenaires ; lien vers Assurance usine et locaux industriels.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP Industrie si elle existe ; sinon créer une page secteur orientant vers les LP produits.",
    "matchStatus": "LP à identifier",
    "seoNote": "Vérifier l’adéquation avec les risques industriels, le formulaire, le suivi SEA et l’indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/services-conseil",
    "path": "/metiers/services-conseil",
    "trail": [
      "Votre métier",
      "Services, conseil et numérique"
    ],
    "title": "Services, conseil et numérique",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Prestations intellectuelles et activités digitales ; orientation vers les offres des assureurs partenaires ; lien vers Assurance bureaux.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/services-conseil/consultant",
    "path": "/metiers/services-conseil/consultant",
    "trail": [
      "Votre métier",
      "Services, conseil et numérique",
      "Consultant"
    ],
    "title": "Consultant",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page métier",
    "objective": "Assurances IARD pour consultants et sociétés de conseil ; garanties à confirmer sur la LP. ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": "https://www.comparateurpro.fr/assurance-consultant-societe-conseil-v2/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories",
    "integration": "Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres.",
    "matchStatus": "LP fournie – à valider",
    "seoNote": "Vérifier le formulaire, l’information sur les destinataires, le cadre de transmission des données, le tracking SEA et le routage des leads.",
    "indexApproved": false
  },
  {
    "id": "metiers/services-conseil/freelance-informatique",
    "path": "/metiers/services-conseil/freelance-informatique",
    "trail": [
      "Votre métier",
      "Services, conseil et numérique",
      "Freelance informatique"
    ],
    "title": "Freelance informatique",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/services-conseil/agence-communication",
    "path": "/metiers/services-conseil/agence-communication",
    "trail": [
      "Votre métier",
      "Services, conseil et numérique",
      "Agence de communication"
    ],
    "title": "Agence de communication",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/sante-professions-liberales",
    "path": "/metiers/sante-professions-liberales",
    "trail": [
      "Votre métier",
      "Santé et professions libérales"
    ],
    "title": "Santé et professions libérales",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Risques spécifiques aux professions libérales ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/sante-professions-liberales/professionnels-sante",
    "path": "/metiers/sante-professions-liberales/professionnels-sante",
    "trail": [
      "Votre métier",
      "Santé et professions libérales",
      "Professionnels de santé"
    ],
    "title": "Professionnels de santé",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/sante-professions-liberales/droit-chiffre",
    "path": "/metiers/sante-professions-liberales/droit-chiffre",
    "trail": [
      "Votre métier",
      "Santé et professions libérales",
      "Professions du droit et du chiffre"
    ],
    "title": "Professions du droit et du chiffre",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/immobilier",
    "path": "/metiers/immobilier",
    "trail": [
      "Votre métier",
      "Immobilier"
    ],
    "title": "Immobilier",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Agents immobiliers et administrateurs de biens ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/immobilier/syndics-gestionnaires",
    "path": "/metiers/immobilier/syndics-gestionnaires",
    "trail": [
      "Votre métier",
      "Immobilier",
      "Syndics et gestionnaires immobiliers"
    ],
    "title": "Syndics et gestionnaires immobiliers",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "RC professionnelle, protection juridique et besoins spécifiques ; vérifier l’appétence des partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers/transport-logistique",
    "path": "/metiers/transport-logistique",
    "trail": [
      "Votre métier",
      "Transport et logistique"
    ],
    "title": "Transport et logistique",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Transporteurs, coursiers, taxis et VTC ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/transport-logistique/taxi-vtc",
    "path": "/metiers/transport-logistique/taxi-vtc",
    "trail": [
      "Votre métier",
      "Transport et logistique",
      "Taxi et VTC"
    ],
    "title": "Taxi et VTC",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page métier",
    "objective": "Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/associations",
    "path": "/metiers/associations",
    "trail": [
      "Votre métier",
      "Associations"
    ],
    "title": "Associations",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Risques liés aux activités associatives ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "metiers/agriculture",
    "path": "/metiers/agriculture",
    "trail": [
      "Votre métier",
      "Agriculture"
    ],
    "title": "Agriculture",
    "section": "Votre métier",
    "priority": "P1",
    "type": "Page secteur",
    "objective": "Assurances des agriculteurs et exploitations agricoles ; offre à confirmer selon le contenu de la LP. ; orientation vers les offres des assureurs partenaires.",
    "cta": "Demander des devis",
    "seaUrl": "https://www.comparateurpro.fr/assurance/agriculteur?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories",
    "integration": "Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres.",
    "matchStatus": "LP fournie – à valider",
    "seoNote": "Vérifier le formulaire, l’information sur les destinataires, le cadre de transmission des données, le tracking SEA et le routage des leads.",
    "indexApproved": false
  },
  {
    "id": "metiers/garages-automobile",
    "path": "/metiers/garages-automobile",
    "trail": [
      "Votre métier",
      "Garages et professionnels de l’automobile"
    ],
    "title": "Garages et professionnels de l’automobile",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "RC, multirisque et locaux ; vérifier les offres des partenaires et leur capacité à recevoir ces leads.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers/e-commerce",
    "path": "/metiers/e-commerce",
    "trail": [
      "Votre métier",
      "E-commerce"
    ],
    "title": "E-commerce",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "RC, cyber, stocks et marchandises ; vérifier les offres des partenaires et leur capacité à recevoir ces leads.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers/franchises",
    "path": "/metiers/franchises",
    "trail": [
      "Votre métier",
      "Franchisés"
    ],
    "title": "Franchisés",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Multirisque, RC et protection sociale ; vérifier les offres des partenaires et leur capacité à recevoir ces leads.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers/nettoyage",
    "path": "/metiers/nettoyage",
    "trail": [
      "Votre métier",
      "Entreprises de nettoyage"
    ],
    "title": "Entreprises de nettoyage",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "RC professionnelle et véhicules ; vérifier les offres des partenaires et leur capacité à recevoir ces leads.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers/securite",
    "path": "/metiers/securite",
    "trail": [
      "Votre métier",
      "Entreprises de sécurité"
    ],
    "title": "Entreprises de sécurité",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "Responsabilité civile et risques du métier ; vérifier les offres des partenaires et leur capacité à recevoir ces leads.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "metiers/formation",
    "path": "/metiers/formation",
    "trail": [
      "Votre métier",
      "Organismes de formation"
    ],
    "title": "Organismes de formation",
    "section": "Votre métier",
    "priority": "P2",
    "type": "Page secteur",
    "objective": "RC professionnelle et locaux ; vérifier les offres des partenaires et leur capacité à recevoir ces leads.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "entreprises",
    "path": "/entreprises",
    "trail": [
      "Votre entreprise"
    ],
    "title": "Votre entreprise",
    "section": "Votre entreprise",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Orientation selon le profil, le statut et la taille de l’entreprise ; mise en relation avec les partenaires.",
    "cta": "Identifier mes besoins",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "entreprises/micro-entrepreneurs",
    "path": "/entreprises/micro-entrepreneurs",
    "trail": [
      "Votre entreprise",
      "Micro-entrepreneurs et freelances"
    ],
    "title": "Micro-entrepreneurs et freelances",
    "section": "Votre entreprise",
    "priority": "P1",
    "type": "Page profil",
    "objective": "Offres ciblées pour indépendants, avec accès au PER individuel et à la gestion de patrimoine ; mise en relation selon le profil.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "entreprises/creation-entreprise",
    "path": "/entreprises/creation-entreprise",
    "trail": [
      "Votre entreprise",
      "Créateurs d’entreprise"
    ],
    "title": "Créateurs d’entreprise",
    "section": "Votre entreprise",
    "priority": "P1",
    "type": "Page profil",
    "objective": "Diagnostic de démarrage, premières couvertures et préparation de la retraite du dirigeant ; mise en relation selon le profil.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "entreprises/tpe-pme",
    "path": "/entreprises/tpe-pme",
    "trail": [
      "Votre entreprise",
      "TPE et PME"
    ],
    "title": "TPE et PME",
    "section": "Votre entreprise",
    "priority": "P1",
    "type": "Page profil",
    "objective": "Protection de l’entreprise et de ses salariés, retraite individuelle et accompagnement patrimonial du dirigeant ; mise en relation selon le profil.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "entreprises/eti-grandes-entreprises",
    "path": "/entreprises/eti-grandes-entreprises",
    "trail": [
      "Votre entreprise",
      "ETI et grandes entreprises"
    ],
    "title": "ETI et grandes entreprises",
    "section": "Votre entreprise",
    "priority": "P2",
    "type": "Page profil",
    "objective": "Risques complexes, offres sur mesure ; mise en relation selon le profil.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser la LP si elle correspond à l’intention ; sinon créer une page d’orientation vers la LP.",
    "matchStatus": "LP à identifier",
    "seoNote": "Conserver l’URL, les formulaires et le suivi des conversions ; vérifier contenu, navigation et indexation.",
    "indexApproved": false
  },
  {
    "id": "besoins",
    "path": "/besoins",
    "trail": [
      "Votre besoin"
    ],
    "title": "Votre besoin",
    "section": "Votre besoin",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Entrée par intention ; raccourcis vers les offres existantes (activité, locaux, RC, salariés, dirigeant, retraite, création), et quatre parcours de situation.",
    "cta": "Identifier mon besoin",
    "seaUrl": null,
    "integration": "Raccourcis directs vers les LP et pages existantes ; ne pas créer de doublons.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Tester navigation et CTA ; voir onglet Parcours par besoin.",
    "indexApproved": false
  },
  {
    "id": "besoins/changer-assurance-professionnelle",
    "path": "/besoins/changer-assurance-professionnelle",
    "trail": [
      "Votre besoin",
      "Changer d’assurance professionnelle"
    ],
    "title": "Changer d’assurance professionnelle",
    "section": "Votre besoin",
    "priority": "P1",
    "type": "Page intention / LP de lead",
    "objective": "Qualifier le contrat actuel, motif de changement, activité et échéance ; orienter vers un partenaire.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "besoins/renouvellement-assurance-professionnelle",
    "path": "/besoins/renouvellement-assurance-professionnelle",
    "trail": [
      "Votre besoin",
      "Renouveler mon assurance professionnelle"
    ],
    "title": "Renouveler mon assurance professionnelle",
    "section": "Votre besoin",
    "priority": "P1",
    "type": "Page intention / LP de lead",
    "objective": "Qualifier la date d’échéance, le type d’assurance et les besoins renouvelés ; transmission au partenaire.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "besoins/assurance-apres-resiliation",
    "path": "/besoins/assurance-apres-resiliation",
    "trail": [
      "Votre besoin",
      "Assurance professionnelle après résiliation"
    ],
    "title": "Assurance professionnelle après résiliation",
    "section": "Votre besoin",
    "priority": "P2",
    "type": "Page intention / LP de lead",
    "objective": "Qualifier la situation de résiliation et vérifier l’appétence des partenaires sans promettre une acceptation.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "besoins/assurance-multi-etablissements",
    "path": "/besoins/assurance-multi-etablissements",
    "trail": [
      "Votre besoin",
      "Assurer plusieurs établissements"
    ],
    "title": "Assurer plusieurs établissements",
    "section": "Votre besoin",
    "priority": "P2",
    "type": "Page intention / LP de lead",
    "objective": "Qualifier le nombre de sites, les activités, locaux et besoins de couverture ; orienter si partenaires disponibles.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Réutiliser une LP dédiée si disponible ; sinon mutualiser le parcours existant avec le besoin prérempli.",
    "matchStatus": "LP à identifier",
    "seoNote": "Valider le périmètre des partenaires, la demande SEA, le formulaire, le tracking et le routage.",
    "indexApproved": false
  },
  {
    "id": "conseils",
    "path": "/conseils",
    "trail": [
      "Conseils et ressources"
    ],
    "title": "Conseils et ressources",
    "section": "Conseils et ressources",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Guides d’aide à la décision et prévention",
    "cta": "Lire les conseils",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "conseils/assurances-obligatoires",
    "path": "/conseils/assurances-obligatoires",
    "trail": [
      "Conseils et ressources",
      "Assurances obligatoires"
    ],
    "title": "Assurances obligatoires",
    "section": "Conseils et ressources",
    "priority": "P1",
    "type": "Guide",
    "objective": "Guide par activité, avec vérification réglementaire",
    "cta": "Voir les assurances",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "conseils/prix-assurance-pro",
    "path": "/conseils/prix-assurance-pro",
    "trail": [
      "Conseils et ressources",
      "Combien coûte une assurance pro ?"
    ],
    "title": "Combien coûte une assurance pro ?",
    "section": "Conseils et ressources",
    "priority": "P1",
    "type": "Guide",
    "objective": "Comparer les facteurs de prix et les garanties selon le profil ; orienter vers les demandes de devis, sans promettre de tarifs instantanés.",
    "cta": "Voir les assurances",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "conseils/rc-pro-ou-multirisque",
    "path": "/conseils/rc-pro-ou-multirisque",
    "trail": [
      "Conseils et ressources",
      "RC pro ou multirisque ?"
    ],
    "title": "RC pro ou multirisque ?",
    "section": "Conseils et ressources",
    "priority": "P1",
    "type": "Guide",
    "objective": "Comparer les besoins et garanties",
    "cta": "Voir les assurances",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "conseils/prevention-risques",
    "path": "/conseils/prevention-risques",
    "trail": [
      "Conseils et ressources",
      "Prévention des risques"
    ],
    "title": "Prévention des risques",
    "section": "Conseils et ressources",
    "priority": "P2",
    "type": "Guide",
    "objective": "Bonnes pratiques : locaux, cyber, mobilité",
    "cta": "Voir les assurances",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "conseils/faq",
    "path": "/conseils/faq",
    "trail": [
      "Conseils et ressources",
      "FAQ assurance professionnelle"
    ],
    "title": "FAQ assurance professionnelle",
    "section": "Conseils et ressources",
    "priority": "P1",
    "type": "Guide",
    "objective": "Réponses aux questions fréquentes",
    "cta": "Voir les assurances",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "conseils/glossaire",
    "path": "/conseils/glossaire",
    "trail": [
      "Conseils et ressources",
      "Glossaire"
    ],
    "title": "Glossaire",
    "section": "Conseils et ressources",
    "priority": "P2",
    "type": "Guide",
    "objective": "Définitions et termes de contrats",
    "cta": "Voir les assurances",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "contact",
    "path": "/contact",
    "trail": [
      "Devis et mise en relation"
    ],
    "title": "Devis et mise en relation",
    "section": "Devis et mise en relation",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Entrée vers les formulaires de qualification des besoins, transmission aux partenaires assureurs et demande de contact.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "contact/devis",
    "path": "/contact/devis",
    "trail": [
      "Devis et mise en relation",
      "Demander des devis"
    ],
    "title": "Demander des devis",
    "section": "Devis et mise en relation",
    "priority": "P1",
    "type": "Conversion",
    "objective": "Formulaire de qualification : activité, besoin, coordonnées, information sur la transmission au partenaire ; pas de devis garanti ou de souscription directe.",
    "cta": "Envoyer ma demande",
    "seaUrl": null,
    "integration": "Raccorder les CTA au formulaire LP et organiser le routage des demandes qualifiées.",
    "matchStatus": "Parcours à identifier",
    "seoNote": "Tester l’information sur les destinataires, la transmission, la confirmation et la mesure des leads.",
    "indexApproved": false
  },
  {
    "id": "contact/rappel",
    "path": "/contact/rappel",
    "trail": [
      "Devis et mise en relation",
      "Être rappelé"
    ],
    "title": "Être rappelé",
    "section": "Devis et mise en relation",
    "priority": "P1",
    "type": "Conversion",
    "objective": "Demande de rappel par un partenaire ou par le service d’orientation selon le parcours réel.",
    "cta": "Être rappelé",
    "seaUrl": null,
    "integration": "Raccorder le CTA au formulaire ou parcours SEA existant, si pertinent.",
    "matchStatus": "Parcours à identifier",
    "seoNote": "Tester formulaire, page de confirmation, consentement et mesure des conversions.",
    "indexApproved": false
  },
  {
    "id": "contact/diagnostic-assurances",
    "path": "/contact/diagnostic-assurances",
    "trail": [
      "Devis et mise en relation",
      "Diagnostic des besoins en assurance"
    ],
    "title": "Diagnostic des besoins en assurance",
    "section": "Devis et mise en relation",
    "priority": "P1",
    "type": "Conversion",
    "objective": "Parcours indicatif : activité, taille, locaux, risques et besoins ; orienter vers les LP adaptées. Proposer les besoins complémentaires au choix de l’utilisateur.",
    "cta": "Identifier mes besoins",
    "seaUrl": null,
    "integration": "Formulaire progressif mutualisé ; préremplir les champs connus, séparer les demandes complémentaires et confirmer la transmission aux partenaires.",
    "matchStatus": "Parcours à développer",
    "seoNote": "Mesurer abandon par étape, validation, acceptation et routage ; information sur destinataires et accord adapté.",
    "indexApproved": false
  },
  {
    "id": "assistance",
    "path": "/assistance",
    "trail": [
      "Aide et contact"
    ],
    "title": "Aide et contact",
    "section": "Aide et contact",
    "priority": "P2",
    "type": "Page rubrique",
    "objective": "Assistance limitée aux demandes de mise en relation et questions sur le fonctionnement du comparateur.",
    "cta": "Contacter Comparateur Pro",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assistance/suivi-demande",
    "path": "/assistance/suivi-demande",
    "trail": [
      "Aide et contact",
      "Suivre ma demande"
    ],
    "title": "Suivre ma demande",
    "section": "Aide et contact",
    "priority": "P2",
    "type": "Service",
    "objective": "Informations sur les prochaines étapes et contact du service pour une demande transmise ; suivi en ligne uniquement si disponible.",
    "cta": "Contacter Comparateur Pro",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assistance/qui-contacter-sinistre",
    "path": "/assistance/qui-contacter-sinistre",
    "trail": [
      "Aide et contact",
      "À qui déclarer un sinistre ?"
    ],
    "title": "À qui déclarer un sinistre ?",
    "section": "Aide et contact",
    "priority": "P2",
    "type": "Guide",
    "objective": "Indiquer que les déclarations, l’instruction et l’indemnisation relèvent de l’assureur ou de son gestionnaire ; orienter vers le contact du contrat.",
    "cta": "Contacter mon assureur",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assistance/attestations-contrats",
    "path": "/assistance/attestations-contrats",
    "trail": [
      "Aide et contact",
      "Où obtenir mes attestations et contrats ?"
    ],
    "title": "Où obtenir mes attestations et contrats ?",
    "section": "Aide et contact",
    "priority": "P2",
    "type": "Guide",
    "objective": "Orienter vers l’assureur ou son intermédiaire désigné ; Comparateur Pro ne délivre pas d’attestation ni de contrat.",
    "cta": "Contacter mon assureur",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "assistance/nous-contacter",
    "path": "/assistance/nous-contacter",
    "trail": [
      "Aide et contact",
      "Nous contacter"
    ],
    "title": "Nous contacter",
    "section": "Aide et contact",
    "priority": "P1",
    "type": "Service",
    "objective": "Contact de Comparateur Pro pour questions sur le service ou l’envoi d’une demande, pas pour la gestion de contrats.",
    "cta": "Contacter Comparateur Pro",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations",
    "path": "/informations",
    "trail": [
      "À propos et informations légales"
    ],
    "title": "À propos et informations légales",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Page rubrique",
    "objective": "Réassurance et transparence",
    "cta": "Nous contacter",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations/qui-sommes-nous",
    "path": "/informations/qui-sommes-nous",
    "trail": [
      "À propos et informations légales",
      "Qui sommes-nous ?"
    ],
    "title": "Qui sommes-nous ?",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Présentation de Comparateur Pro comme plateforme de génération de leads et mise en relation avec des assureurs partenaires ; préciser son rôle réel.",
    "cta": "Comprendre le service",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations/fonctionnement",
    "path": "/informations/fonctionnement",
    "trail": [
      "À propos et informations légales",
      "Comment fonctionne Comparateur Pro ?"
    ],
    "title": "Comment fonctionne Comparateur Pro ?",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Expliquer le parcours : qualification de la demande, transmission aux partenaires, prise de contact ; transparence sur le périmètre et l’absence de souscription directe.",
    "cta": "Demander des devis",
    "seaUrl": null,
    "integration": "Page de réassurance reliée à tous les formulaires.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Valider le fonctionnement réel et éviter toute promesse de comparaison instantanée.",
    "indexApproved": false
  },
  {
    "id": "informations/partenaires-transparence",
    "path": "/informations/partenaires-transparence",
    "trail": [
      "À propos et informations légales",
      "Partenaires et transparence"
    ],
    "title": "Partenaires et transparence",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Présenter le périmètre des partenaires, les modalités de mise en relation, de référencement et de rémunération selon le modèle réel ; critères de classement si applicables.",
    "cta": "Comprendre le service",
    "seaUrl": null,
    "integration": "Lien visible depuis les formulaires et le pied de page.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Valider les informations et mentions applicables avec l’équipe juridique.",
    "indexApproved": false
  },
  {
    "id": "informations/mentions-legales",
    "path": "/informations/mentions-legales",
    "trail": [
      "À propos et informations légales",
      "Mentions légales"
    ],
    "title": "Mentions légales",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Identité de l’éditeur, rôle et statut juridique réel, mentions applicables à valider ; ne pas présenter Comparateur Pro comme assureur.",
    "cta": "Nous contacter",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations/confidentialite",
    "path": "/informations/confidentialite",
    "trail": [
      "À propos et informations légales",
      "Politique de confidentialité"
    ],
    "title": "Politique de confidentialité",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Information sur les données collectées et leur transmission aux partenaires, finalités, destinataires et droits ; à valider avec le responsable de traitement.",
    "cta": "Nous contacter",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations/cookies",
    "path": "/informations/cookies",
    "trail": [
      "À propos et informations légales",
      "Gestion des cookies"
    ],
    "title": "Gestion des cookies",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Choix et préférences de consentement",
    "cta": "Nous contacter",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations/reclamations",
    "path": "/informations/reclamations",
    "trail": [
      "À propos et informations légales",
      "Réclamations et médiation"
    ],
    "title": "Réclamations et médiation",
    "section": "À propos et informations légales",
    "priority": "P1",
    "type": "Information",
    "objective": "Réclamations relatives au service de mise en relation ; distinguer les réclamations relatives au contrat, à adresser à l’assureur. Procédure à valider.",
    "cta": "Nous contacter",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  },
  {
    "id": "informations/accessibilite",
    "path": "/informations/accessibilite",
    "trail": [
      "À propos et informations légales",
      "Accessibilité"
    ],
    "title": "Accessibilité",
    "section": "À propos et informations légales",
    "priority": "P2",
    "type": "Information",
    "objective": "Informations d’accessibilité à adapter au site",
    "cta": "Nous contacter",
    "seaUrl": null,
    "integration": "Page de navigation, service ou contenu ; lien vers les LP pertinentes si utile.",
    "matchStatus": "Hors mapping LP direct",
    "seoNote": "Vérifier le maillage et éviter les redirections inutiles.",
    "indexApproved": false
  }
];
