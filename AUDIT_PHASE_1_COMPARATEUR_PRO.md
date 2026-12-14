# PHASE 1 — Audit complet | Comparateur Pro

**État : audit réalisé, aucun développement commencé.** Sources lues : les quatre onglets de `Arborescence mini site assurance.xlsx`, `Cahier_des_charges_Agent_IA_Comparateur_Pro.docx` et `rapport-benchmark.docx`. Date de l’environnement : 14 décembre 2026.

## 1. Synthèse exécutive
- **111 pages exactement** : 56 P1 et 55 P2. URL proposées distinctes : 111.
- **9 rubriques de premier niveau** dans la feuille 1. La navigation principale prescrite est de cinq entrées ; les rubriques transactionnelles, aide et légales restent des destinations secondaires (contact/footer), pas des onglets principaux.
- **4 URL LP SEA explicitement fournies** dans le classeur. Les 68 lignes « LP à identifier » ne sont pas des LP connues ; il faut les traiter comme des correspondances en attente, sans créer une URL de campagne supposée. Les destinations externes n’ont pas été testées en direct dans le cadre de cet audit documentaire ; leur état reste à contrôler.
- Le classeur est la référence d’architecture et de priorités, mais n’est pas un dossier de production : les descriptions détaillées, éléments de marque, règles partenaires/CRM, données de tracking, textes juridiques et critères d’indexation sont incomplets ou non fournis.
- Les quatre onglets ont été analysés ; l’onglet Pilotage des leads fournit un modèle de KPI, mais **aucune donnée opérationnelle n’est renseignée**.

## 2. État des ressources disponibles
| Ressource | Constat |
|---|---|
| `Arborescence mini site assurance.xlsx` | 4 onglets : Feuille 1 (111 pages), Benchmark et recommandations (18 lignes de recommandations), Parcours par besoin (14 lignes d’intentions/qualification, dont un besoin complémentaire optionnel, + 1 règle UX), Pilotage des leads (80 lignes d’offres renseignées, 22 colonnes ; 119 lignes restantes non renseignées). |
| `Cahier_des_charges_Agent_IA_Comparateur_Pro.docx` | Confirme règles de préservation des LP, prudence sur les données, états réels des formulaires/CRM, validation humaine pour changements irréversibles ; reprend les volumes et recommandations principales. |
| `rapport-benchmark.docx` | Benchmark déclaré daté du 11/12/2026 : Alan, Matmut Pro, Indépendant.io, Allianz sur TNS, IARD et protection sociale collective. Observations concurrentielles, non substitut aux données produit/partenaires Comparateur Pro. |
| Logo, charte, photos, icônes, code existant, fichiers de formulaires ou documentation d’API/CRM | Aucun présent dans le dépôt examiné. À fournir/valider avant identité graphique fidèle, reprise de formulaires ou intégration. |

## 3. Inventaire complet des pages
Les pages ci-dessous reprennent les valeurs de Feuille 1 sans changement d’URL ni suppression. Les chemins hiérarchiques, titres, priorité, type, proposition de contenu, CTA, URL SEA et statut de rapprochement sont conservés. “—” indique une cellule vide dans le classeur, pas une décision de l’audit.

| # | Hiérarchie (N1 › N2 › N3 › N4) | URL proposée | P | Type de page | Objectif / contenu du classeur | CTA | URL LP SEA existante | Statut de rapprochement |
|---:|---|---|:---:|---|---|---|---|---|
| 1 | Accueil | / | P1 | Accueil | Comparateur Pro : acquisition SEA/SEO, entrées par assurance, métier, entreprise et besoin ; mise en relation avec les assureurs partenaires. Raccourcis et diagnostic de besoins. | Demander des devis | — | Hors mapping LP direct |
| 2 | Assurances à comparer | /assurances | P1 | Page rubrique | Catégories d’assurances à comparer ; orientation vers les LP de génération de demandes et les assureurs partenaires. | Découvrir les offres | — | Hors mapping LP direct |
| 3 | Assurances à comparer › Assurances de l’activité professionnelle | /assurances/activite-professionnelle | P1 | Page univers | Orienter les entreprises vers les assurances de leurs responsabilités, biens, véhicules, projets et risques professionnels. | Découvrir les offres | — | Hors mapping LP direct |
| 4 | Assurances à comparer › Assurances de l’activité professionnelle › Responsabilité civile professionnelle | /assurances/rc-pro | P1 | Page catégorie / LP de lead | RC pro, exploitation et dommages aux tiers | Demander des devis | — | LP à identifier |
| 5 | Assurances à comparer › Assurances de l’activité professionnelle › Responsabilité civile professionnelle › RC exploitation | /assurances/rc-pro/rc-exploitation | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 6 | Assurances à comparer › Assurances de l’activité professionnelle › Responsabilité civile professionnelle › RC des dirigeants | /assurances/rc-pro/rc-dirigeants | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 7 | Assurances à comparer › Assurances de l’activité professionnelle › Responsabilité civile professionnelle › Responsabilité civile médicale | /assurances/rc-pro/rc-medicale | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 8 | Assurances à comparer › Assurances de l’activité professionnelle › Multirisque professionnelle | /assurances/multirisque-pro | P1 | Page catégorie / LP de lead | Couverture globale de l’activité : responsabilité civile, biens, équipements, pertes d’exploitation selon les offres ; lien vers l’assurance des locaux pour un besoin ciblé. | Demander des devis | — | LP à identifier |
| 9 | Assurances à comparer › Assurances de l’activité professionnelle › Multirisque professionnelle › Perte d’exploitation | /assurances/multirisque-pro/perte-exploitation | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 10 | Assurances à comparer › Assurances de l’activité professionnelle › Multirisque professionnelle › Matériel et marchandises | /assurances/multirisque-pro/materiel-marchandises | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 11 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance des locaux professionnels | /assurances/multirisque-pro/locaux-professionnels | P1 | Page catégorie / LP de lead | Page d’orientation des propriétaires et locataires vers les quatre types de locaux : local commercial, entrepôt, usine et bureaux ; qualification du besoin et mise en relation. | Demander des devis | — | LP à identifier |
| 12 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance des locaux professionnels › Assurance local commercial | /assurances/multirisque-pro/locaux-professionnels/local-commercial | P1 | Page offre / LP de lead | Boutiques et points de vente : bâtiment, vitrine, incendie, vol et marchandises selon les offres. | Demander des devis | — | LP à identifier |
| 13 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance des locaux professionnels › Assurance entrepôt | /assurances/multirisque-pro/locaux-professionnels/entrepot | P1 | Page offre / LP de lead | Entrepôts et plateformes logistiques : bâtiment, stocks, incendie et risques associés selon les offres. | Demander des devis | — | LP à identifier |
| 14 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance des locaux professionnels › Assurance usine et locaux industriels | /assurances/multirisque-pro/locaux-professionnels/usine-locaux-industriels | P2 | Page offre / LP de lead | Sites de production et bâtiments industriels : équipements, incendie, machines et pertes d’exploitation selon les offres. | Demander des devis | — | LP à identifier |
| 15 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance des locaux professionnels › Assurance bureaux | /assurances/multirisque-pro/locaux-professionnels/bureaux | P1 | Page offre / LP de lead | Cabinets, agences et bureaux : locaux, mobilier, informatique et dégâts des eaux selon les offres. | Demander des devis | — | LP à identifier |
| 16 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance des locaux professionnels › Assurance propriétaire non occupant (PNO professionnel) | /assurances/multirisque-pro/locaux-professionnels/pno-professionnel | P2 | Page offre / LP de lead | Qualifier le propriétaire bailleur non occupant, le type de local et l’usage ; offre à confirmer auprès des partenaires. | Demander des devis | — | LP à identifier |
| 17 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance construction | /assurances/construction | P1 | Page catégorie / LP de lead | Risques spécifiques aux travaux et chantiers | Demander des devis | — | LP à identifier |
| 18 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance construction › Assurance décennale | /assurances/construction/decennale | P1 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 19 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance construction › Tous risques chantier | /assurances/construction/tous-risques-chantier | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 20 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance construction › Dommages-ouvrage | /assurances/construction/dommages-ouvrage | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 21 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance véhicules professionnels | /assurances/vehicules-pro | P1 | Page catégorie / LP de lead | Mobilité d’entreprise, utilitaires et flottes | Demander des devis | — | LP à identifier |
| 22 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance véhicules professionnels › Auto et utilitaire professionnel | /assurances/vehicules-pro/auto-utilitaire | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 23 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance véhicules professionnels › Flotte automobile | /assurances/vehicules-pro/flotte-automobile | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 24 | Assurances à comparer › Assurances de l’activité professionnelle › Assurance véhicules professionnels › Marchandises transportées | /assurances/vehicules-pro/marchandises-transportees | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 25 | Assurances à comparer › Assurances de l’activité professionnelle › Cyberassurance | /assurances/cyber | P1 | Page catégorie / LP de lead | Cyberattaques, incidents numériques et continuité | Demander des devis | — | LP à identifier |
| 26 | Assurances à comparer › Assurances de l’activité professionnelle › Protection juridique professionnelle | /assurances/protection-juridique | P1 | Page catégorie / LP de lead | Prévention, assistance et litiges professionnels | Demander des devis | — | LP à identifier |
| 27 | Assurances à comparer › Protection sociale | /assurances/protection-sociale | P1 | Page univers | Distinguer protection individuelle des TNS et protection collective des salariés ; orienter vers les LP SEA existantes. | Découvrir les offres | — | Hors mapping LP direct |
| 28 | Assurances à comparer › Protection sociale › Protection sociale individuelle (TNS) | /assurances/sante-prevoyance | P1 | Page catégorie / LP de lead | Protection sociale individuelle : santé, prévoyance et loi Madelin des indépendants ; orienter vers la LP TNS existante. | Demander des devis | — | LP associée – à valider |
| 29 | Assurances à comparer › Protection sociale › Protection sociale individuelle (TNS) › Loi Madelin – protection sociale des TNS | /assurances/sante-prevoyance/loi-madelin | P1 | Guide | Expliquer le dispositif Madelin, la santé et la prévoyance des TNS, les conditions et plafonds de déductibilité, et le lien avec le PER individuel. | Découvrir les offres TNS | https://www.comparateurpro.fr/assurance-tns-pro-v2-adw?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | LP fournie – à valider |
| 30 | Assurances à comparer › Protection sociale › Protection sociale individuelle (TNS) › Santé des indépendants | /assurances/sante-prevoyance/sante-independants | P2 | Page offre / LP de lead | Garanties santé des indépendants, conditions et éligibilité au dispositif Madelin. | Demander des devis | — | LP associée – à valider |
| 31 | Assurances à comparer › Protection sociale › Protection sociale individuelle (TNS) › Prévoyance des indépendants | /assurances/sante-prevoyance/prevoyance-independants | P2 | Page offre / LP de lead | Garanties prévoyance des indépendants, conditions et éligibilité au dispositif Madelin. | Demander des devis | — | LP associée – à valider |
| 32 | Assurances à comparer › Protection sociale › Protection sociale individuelle (TNS) › Prévoyance du dirigeant | /assurances/sante-prevoyance/prevoyance-dirigeant | P2 | Page offre / LP de lead | Qualifier le statut du dirigeant et ses besoins de protection ; distinguer la prévoyance TNS et les autres statuts selon offres. | Demander des devis | — | LP à identifier |
| 33 | Assurances à comparer › Protection sociale › Protection sociale collective | /assurances/sante-prevoyance/protection-sociale-collective | P1 | Page catégorie / LP de lead | Protection sociale des salariés et des entreprises : santé et prévoyance collective, selon l’offre. | Demander des devis | https://www.comparateurpro.fr/protection-sociale-collective/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | LP fournie – à valider |
| 34 | Assurances à comparer › Protection sociale › Protection sociale collective › Mutuelle collective | /assurances/sante-prevoyance/mutuelle-collective | P1 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP associée – à valider |
| 35 | Assurances à comparer › Protection sociale › Protection sociale collective › Prévoyance collective | /assurances/sante-prevoyance/prevoyance-collective | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP associée – à valider |
| 36 | Assurances à comparer › Épargne, retraite et patrimoine | /assurances/epargne-retraite | P1 | Page univers | Solutions de retraite, épargne et gestion du patrimoine pour les dirigeants et leurs équipes | Découvrir les solutions | — | Hors mapping LP direct |
| 37 | Assurances à comparer › Épargne, retraite et patrimoine › Retraite du dirigeant | /assurances/epargne-retraite/retraite-dirigeant | P2 | Guide | Panorama des solutions de retraite du dirigeant et orientation vers le PER individuel selon son statut | Découvrir le PER individuel | — | Hors mapping LP direct |
| 38 | Assurances à comparer › Épargne, retraite et patrimoine › Retraite individuelle (PERin) | /assurances/epargne-retraite/per-individuel | P1 | Page offre / LP de lead | Préparer sa retraite : PER individuel, versements, fiscalité et sorties ; distinguer les anciens contrats retraite Madelin et les possibilités de transfert. | Demander un rendez-vous | — | LP à identifier |
| 39 | Assurances à comparer › Épargne, retraite et patrimoine › Gestion de patrimoine des dirigeants | /assurances/epargne-retraite/gestion-patrimoine-dirigeants | P1 | Page offre / mise en relation | Présentation des besoins patrimoniaux du dirigeant et mise en relation avec un partenaire compétent, si disponible. | Être mis en relation | — | LP à identifier |
| 40 | Assurances à comparer › Épargne, retraite et patrimoine › Épargne salariale | /assurances/epargne-retraite/epargne-salariale | P2 | Page offre / LP de lead | Critères de choix, garanties et exclusions à comparer selon les offres des partenaires ; formulaire de mise en relation. | Demander des devis | — | LP à identifier |
| 41 | Assurances à comparer › Épargne, retraite et patrimoine › Retraite collective | /assurances/epargne-retraite/retraite-collective | P2 | Page offre / LP de lead | Solutions de retraite collective d’entreprise selon offres partenaires et critères d’éligibilité. | Demander des devis | — | LP à identifier |
| 42 | Votre métier | /metiers | P1 | Page rubrique | Accès aux LP par secteur d’activité et aux partenaires susceptibles de répondre au besoin. | Trouver des offres adaptées | — | Hors mapping LP direct |
| 43 | Votre métier › Bâtiment et travaux publics | /metiers/btp | P1 | Page secteur | Artisans, constructeurs et entreprises du BTP ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 44 | Votre métier › Bâtiment et travaux publics › Plombier-chauffagiste | /metiers/btp/plombier | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 45 | Votre métier › Bâtiment et travaux publics › Électricien | /metiers/btp/electricien | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 46 | Votre métier › Bâtiment et travaux publics › Maçon | /metiers/btp/macon | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 47 | Votre métier › Bâtiment et travaux publics › Peintre | /metiers/btp/peintre | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 48 | Votre métier › Commerce de proximité | /metiers/commerces | P1 | Page secteur | Commerces, boutiques et points de vente ; orientation vers les offres des assureurs partenaires ; lien vers Assurance local commercial. | Demander des devis | — | LP à identifier |
| 49 | Votre métier › Commerce de proximité › Boulangerie-pâtisserie | /metiers/commerces/boulangerie | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 50 | Votre métier › Commerce de proximité › Commerce alimentaire | /metiers/commerces/commerce-alimentaire | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 51 | Votre métier › Commerce de gros et distribution B2B | /metiers/commerce-de-gros | P2 | Page secteur | Grossistes, distributeurs, importateurs et négociants : entrepôts, stocks, marchandises transportées, RC après livraison et pertes d’exploitation. ; orientation vers les offres des assureurs partenaires ; lien vers Assurance entrepôt. | Demander des devis | — | LP à identifier |
| 52 | Votre métier › Hôtellerie et restauration | /metiers/hotellerie-restauration | P1 | Page secteur | Cafés, hôtels, restaurants et traiteurs ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 53 | Votre métier › Hôtellerie et restauration › Restaurant | /metiers/hotellerie-restauration/restaurant | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 54 | Votre métier › Hôtellerie et restauration › Hôtel | /metiers/hotellerie-restauration/hotel | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 55 | Votre métier › Artisanat | /metiers/artisanat | P2 | Page secteur | Ateliers, métiers artisanaux et équipements ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 56 | Votre métier › Artisanat › Coiffure et esthétique | /metiers/artisanat/coiffure-esthetique | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 57 | Votre métier › Industrie | /metiers/industrie | P1 | Page secteur | Entreprises industrielles et manufacturières : sites de production, bris de machines, stocks, pertes d’exploitation, RC et cyberrisques ; orientation vers les offres des assureurs partenaires ; lien vers Assurance usine et locaux industriels. | Demander des devis | — | LP à identifier |
| 58 | Votre métier › Services, conseil et numérique | /metiers/services-conseil | P1 | Page secteur | Prestations intellectuelles et activités digitales ; orientation vers les offres des assureurs partenaires ; lien vers Assurance bureaux. | Demander des devis | — | LP à identifier |
| 59 | Votre métier › Services, conseil et numérique › Consultant | /metiers/services-conseil/consultant | P1 | Page métier | Assurances IARD pour consultants et sociétés de conseil ; garanties à confirmer sur la LP. ; orientation vers les offres des assureurs partenaires. | Demander des devis | https://www.comparateurpro.fr/assurance-consultant-societe-conseil-v2/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | LP fournie – à valider |
| 60 | Votre métier › Services, conseil et numérique › Freelance informatique | /metiers/services-conseil/freelance-informatique | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 61 | Votre métier › Services, conseil et numérique › Agence de communication | /metiers/services-conseil/agence-communication | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 62 | Votre métier › Santé et professions libérales | /metiers/sante-professions-liberales | P1 | Page secteur | Risques spécifiques aux professions libérales ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 63 | Votre métier › Santé et professions libérales › Professionnels de santé | /metiers/sante-professions-liberales/professionnels-sante | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 64 | Votre métier › Santé et professions libérales › Professions du droit et du chiffre | /metiers/sante-professions-liberales/droit-chiffre | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 65 | Votre métier › Immobilier | /metiers/immobilier | P2 | Page secteur | Agents immobiliers et administrateurs de biens ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 66 | Votre métier › Immobilier › Syndics et gestionnaires immobiliers | /metiers/immobilier/syndics-gestionnaires | P2 | Page métier | RC professionnelle, protection juridique et besoins spécifiques ; vérifier l’appétence des partenaires. | Demander des devis | — | LP à identifier |
| 67 | Votre métier › Transport et logistique | /metiers/transport-logistique | P2 | Page secteur | Transporteurs, coursiers, taxis et VTC ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 68 | Votre métier › Transport et logistique › Taxi et VTC | /metiers/transport-logistique/taxi-vtc | P2 | Page métier | Risques du métier, assurances pertinentes et liens vers produits ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 69 | Votre métier › Associations | /metiers/associations | P2 | Page secteur | Risques liés aux activités associatives ; orientation vers les offres des assureurs partenaires. | Demander des devis | — | LP à identifier |
| 70 | Votre métier › Agriculture | /metiers/agriculture | P1 | Page secteur | Assurances des agriculteurs et exploitations agricoles ; offre à confirmer selon le contenu de la LP. ; orientation vers les offres des assureurs partenaires. | Demander des devis | https://www.comparateurpro.fr/assurance/agriculteur?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | LP fournie – à valider |
| 71 | Votre métier › Garages et professionnels de l’automobile | /metiers/garages-automobile | P2 | Page secteur | RC, multirisque et locaux ; vérifier les offres des partenaires et leur capacité à recevoir ces leads. | Demander des devis | — | LP à identifier |
| 72 | Votre métier › E-commerce | /metiers/e-commerce | P2 | Page secteur | RC, cyber, stocks et marchandises ; vérifier les offres des partenaires et leur capacité à recevoir ces leads. | Demander des devis | — | LP à identifier |
| 73 | Votre métier › Franchisés | /metiers/franchises | P2 | Page secteur | Multirisque, RC et protection sociale ; vérifier les offres des partenaires et leur capacité à recevoir ces leads. | Demander des devis | — | LP à identifier |
| 74 | Votre métier › Entreprises de nettoyage | /metiers/nettoyage | P2 | Page secteur | RC professionnelle et véhicules ; vérifier les offres des partenaires et leur capacité à recevoir ces leads. | Demander des devis | — | LP à identifier |
| 75 | Votre métier › Entreprises de sécurité | /metiers/securite | P2 | Page secteur | Responsabilité civile et risques du métier ; vérifier les offres des partenaires et leur capacité à recevoir ces leads. | Demander des devis | — | LP à identifier |
| 76 | Votre métier › Organismes de formation | /metiers/formation | P2 | Page secteur | RC professionnelle et locaux ; vérifier les offres des partenaires et leur capacité à recevoir ces leads. | Demander des devis | — | LP à identifier |
| 77 | Votre entreprise | /entreprises | P1 | Page rubrique | Orientation selon le profil, le statut et la taille de l’entreprise ; mise en relation avec les partenaires. | Identifier mes besoins | — | Hors mapping LP direct |
| 78 | Votre entreprise › Micro-entrepreneurs et freelances | /entreprises/micro-entrepreneurs | P1 | Page profil | Offres ciblées pour indépendants, avec accès au PER individuel et à la gestion de patrimoine ; mise en relation selon le profil. | Demander des devis | — | LP à identifier |
| 79 | Votre entreprise › Créateurs d’entreprise | /entreprises/creation-entreprise | P1 | Page profil | Diagnostic de démarrage, premières couvertures et préparation de la retraite du dirigeant ; mise en relation selon le profil. | Demander des devis | — | LP à identifier |
| 80 | Votre entreprise › TPE et PME | /entreprises/tpe-pme | P1 | Page profil | Protection de l’entreprise et de ses salariés, retraite individuelle et accompagnement patrimonial du dirigeant ; mise en relation selon le profil. | Demander des devis | — | LP à identifier |
| 81 | Votre entreprise › ETI et grandes entreprises | /entreprises/eti-grandes-entreprises | P2 | Page profil | Risques complexes, offres sur mesure ; mise en relation selon le profil. | Demander des devis | — | LP à identifier |
| 82 | Votre besoin | /besoins | P1 | Page rubrique | Entrée par intention ; raccourcis vers les offres existantes (activité, locaux, RC, salariés, dirigeant, retraite, création), et quatre parcours de situation. | Identifier mon besoin | — | Hors mapping LP direct |
| 83 | Votre besoin › Changer d’assurance professionnelle | /besoins/changer-assurance-professionnelle | P1 | Page intention / LP de lead | Qualifier le contrat actuel, motif de changement, activité et échéance ; orienter vers un partenaire. | Demander des devis | — | LP à identifier |
| 84 | Votre besoin › Renouveler mon assurance professionnelle | /besoins/renouvellement-assurance-professionnelle | P1 | Page intention / LP de lead | Qualifier la date d’échéance, le type d’assurance et les besoins renouvelés ; transmission au partenaire. | Demander des devis | — | LP à identifier |
| 85 | Votre besoin › Assurance professionnelle après résiliation | /besoins/assurance-apres-resiliation | P2 | Page intention / LP de lead | Qualifier la situation de résiliation et vérifier l’appétence des partenaires sans promettre une acceptation. | Demander des devis | — | LP à identifier |
| 86 | Votre besoin › Assurer plusieurs établissements | /besoins/assurance-multi-etablissements | P2 | Page intention / LP de lead | Qualifier le nombre de sites, les activités, locaux et besoins de couverture ; orienter si partenaires disponibles. | Demander des devis | — | LP à identifier |
| 87 | Conseils et ressources | /conseils | P1 | Page rubrique | Guides d’aide à la décision et prévention | Lire les conseils | — | Hors mapping LP direct |
| 88 | Conseils et ressources › Assurances obligatoires | /conseils/assurances-obligatoires | P1 | Guide | Guide par activité, avec vérification réglementaire | Voir les assurances | — | Hors mapping LP direct |
| 89 | Conseils et ressources › Combien coûte une assurance pro ? | /conseils/prix-assurance-pro | P1 | Guide | Comparer les facteurs de prix et les garanties selon le profil ; orienter vers les demandes de devis, sans promettre de tarifs instantanés. | Voir les assurances | — | Hors mapping LP direct |
| 90 | Conseils et ressources › RC pro ou multirisque ? | /conseils/rc-pro-ou-multirisque | P1 | Guide | Comparer les besoins et garanties | Voir les assurances | — | Hors mapping LP direct |
| 91 | Conseils et ressources › Prévention des risques | /conseils/prevention-risques | P2 | Guide | Bonnes pratiques : locaux, cyber, mobilité | Voir les assurances | — | Hors mapping LP direct |
| 92 | Conseils et ressources › FAQ assurance professionnelle | /conseils/faq | P1 | Guide | Réponses aux questions fréquentes | Voir les assurances | — | Hors mapping LP direct |
| 93 | Conseils et ressources › Glossaire | /conseils/glossaire | P2 | Guide | Définitions et termes de contrats | Voir les assurances | — | Hors mapping LP direct |
| 94 | Devis et mise en relation | /contact | P1 | Page rubrique | Entrée vers les formulaires de qualification des besoins, transmission aux partenaires assureurs et demande de contact. | Demander des devis | — | Hors mapping LP direct |
| 95 | Devis et mise en relation › Demander des devis | /contact/devis | P1 | Conversion | Formulaire de qualification : activité, besoin, coordonnées, information sur la transmission au partenaire ; pas de devis garanti ou de souscription directe. | Envoyer ma demande | — | Parcours à identifier |
| 96 | Devis et mise en relation › Être rappelé | /contact/rappel | P1 | Conversion | Demande de rappel par un partenaire ou par le service d’orientation selon le parcours réel. | Être rappelé | — | Parcours à identifier |
| 97 | Devis et mise en relation › Diagnostic des besoins en assurance | /contact/diagnostic-assurances | P1 | Conversion | Parcours indicatif : activité, taille, locaux, risques et besoins ; orienter vers les LP adaptées. Proposer les besoins complémentaires au choix de l’utilisateur. | Identifier mes besoins | — | Parcours à développer |
| 98 | Aide et contact | /assistance | P2 | Page rubrique | Assistance limitée aux demandes de mise en relation et questions sur le fonctionnement du comparateur. | Contacter Comparateur Pro | — | Hors mapping LP direct |
| 99 | Aide et contact › Suivre ma demande | /assistance/suivi-demande | P2 | Service | Informations sur les prochaines étapes et contact du service pour une demande transmise ; suivi en ligne uniquement si disponible. | Contacter Comparateur Pro | — | Hors mapping LP direct |
| 100 | Aide et contact › À qui déclarer un sinistre ? | /assistance/qui-contacter-sinistre | P2 | Guide | Indiquer que les déclarations, l’instruction et l’indemnisation relèvent de l’assureur ou de son gestionnaire ; orienter vers le contact du contrat. | Contacter mon assureur | — | Hors mapping LP direct |
| 101 | Aide et contact › Où obtenir mes attestations et contrats ? | /assistance/attestations-contrats | P2 | Guide | Orienter vers l’assureur ou son intermédiaire désigné ; Comparateur Pro ne délivre pas d’attestation ni de contrat. | Contacter mon assureur | — | Hors mapping LP direct |
| 102 | Aide et contact › Nous contacter | /assistance/nous-contacter | P1 | Service | Contact de Comparateur Pro pour questions sur le service ou l’envoi d’une demande, pas pour la gestion de contrats. | Contacter Comparateur Pro | — | Hors mapping LP direct |
| 103 | À propos et informations légales | /informations | P1 | Page rubrique | Réassurance et transparence | Nous contacter | — | Hors mapping LP direct |
| 104 | À propos et informations légales › Qui sommes-nous ? | /informations/qui-sommes-nous | P1 | Information | Présentation de Comparateur Pro comme plateforme de génération de leads et mise en relation avec des assureurs partenaires ; préciser son rôle réel. | Comprendre le service | — | Hors mapping LP direct |
| 105 | À propos et informations légales › Comment fonctionne Comparateur Pro ? | /informations/fonctionnement | P1 | Information | Expliquer le parcours : qualification de la demande, transmission aux partenaires, prise de contact ; transparence sur le périmètre et l’absence de souscription directe. | Demander des devis | — | Hors mapping LP direct |
| 106 | À propos et informations légales › Partenaires et transparence | /informations/partenaires-transparence | P1 | Information | Présenter le périmètre des partenaires, les modalités de mise en relation, de référencement et de rémunération selon le modèle réel ; critères de classement si applicables. | Comprendre le service | — | Hors mapping LP direct |
| 107 | À propos et informations légales › Mentions légales | /informations/mentions-legales | P1 | Information | Identité de l’éditeur, rôle et statut juridique réel, mentions applicables à valider ; ne pas présenter Comparateur Pro comme assureur. | Nous contacter | — | Hors mapping LP direct |
| 108 | À propos et informations légales › Politique de confidentialité | /informations/confidentialite | P1 | Information | Information sur les données collectées et leur transmission aux partenaires, finalités, destinataires et droits ; à valider avec le responsable de traitement. | Nous contacter | — | Hors mapping LP direct |
| 109 | À propos et informations légales › Gestion des cookies | /informations/cookies | P1 | Information | Choix et préférences de consentement | Nous contacter | — | Hors mapping LP direct |
| 110 | À propos et informations légales › Réclamations et médiation | /informations/reclamations | P1 | Information | Réclamations relatives au service de mise en relation ; distinguer les réclamations relatives au contrat, à adresser à l’assureur. Procédure à valider. | Nous contacter | — | Hors mapping LP direct |
| 111 | À propos et informations légales › Accessibilité | /informations/accessibilite | P2 | Information | Informations d’accessibilité à adapter au site | Nous contacter | — | Hors mapping LP direct |

### Comptage par rubrique
| Rubrique N1 | Pages | P1 | P2 |
|---|---:|---:|---:|
| Accueil | 1 | 1 | 0 |
| Assurances à comparer | 40 | 21 | 19 |
| Votre métier | 35 | 9 | 26 |
| Votre entreprise | 5 | 4 | 1 |
| Votre besoin | 5 | 3 | 2 |
| Conseils et ressources | 7 | 5 | 2 |
| Devis et mise en relation | 4 | 4 | 0 |
| Aide et contact | 5 | 1 | 4 |
| À propos et informations légales | 9 | 8 | 1 |

### Comptage par modèle déclaré dans le classeur
| Type | Pages |
|---|---:|
| Page offre / LP de lead | 24 |
| Page secteur | 18 |
| Page métier | 16 |
| Guide | 10 |
| Page catégorie / LP de lead | 9 |
| Page rubrique | 8 |
| Information | 8 |
| Page profil | 4 |
| Page intention / LP de lead | 4 |
| Page univers | 3 |
| Conversion | 3 |
| Service | 2 |
| Accueil | 1 |
| Page offre / mise en relation | 1 |

### Répartition des statuts de rapprochement
| Statut | Nombre |
|---|---:|
| LP à identifier | 68 |
| Hors mapping LP direct | 31 |
| LP associée – à valider | 5 |
| LP fournie – à valider | 4 |
| Parcours à identifier | 2 |
| Parcours à développer | 1 |

## 4. Architecture proposée à partir de l’Excel
### Navigation principale (ordre conservé)
1. **Assurances à comparer** — hub de catégorie vers les trois univers : activité professionnelle ; protection sociale ; épargne, retraite et patrimoine.
2. **Votre métier** — hub des secteurs et pages métier, avec liens croisés vers les assurances pertinentes lorsque le contenu est documenté.
3. **Votre entreprise** — profils micro-entrepreneur/freelance, création, TPE/PME, ETI/grandes entreprises.
4. **Votre besoin** — changements, renouvellement, résiliation et multi-établissements ; ajouter les raccourcis définis dans l’onglet Parcours comme entrées contextualisées, sans multiplier les pages.
5. **Conseils** — guides, FAQ, glossaire et contenus pédagogiques.

**Secondaire / utilitaire** : Devis et mise en relation, Aide et contact, À propos et informations légales. Les LP SEA doivent rester accessibles directement depuis les bons contextes/menu lorsque demandé ; elles ne sont pas nécessairement absorbées dans les URL SEO proposées.

### Les neuf rubriques de niveau 1 (intégralité feuille 1)
- **Accueil** (1 pages)
- **Assurances à comparer** (40 pages): Assurances de l’activité professionnelle, Protection sociale, Épargne, retraite et patrimoine
- **Votre métier** (35 pages): Agriculture, Artisanat, Associations, Bâtiment et travaux publics, Commerce de gros et distribution B2B, Commerce de proximité, E-commerce, Entreprises de nettoyage, Entreprises de sécurité, Franchisés, Garages et professionnels de l’automobile, Hôtellerie et restauration, Immobilier, Industrie, Organismes de formation, Santé et professions libérales, Services, conseil et numérique, Transport et logistique
- **Votre entreprise** (5 pages): Créateurs d’entreprise, ETI et grandes entreprises, Micro-entrepreneurs et freelances, TPE et PME
- **Votre besoin** (5 pages): Assurance professionnelle après résiliation, Assurer plusieurs établissements, Changer d’assurance professionnelle, Renouveler mon assurance professionnelle
- **Conseils et ressources** (7 pages): Assurances obligatoires, Combien coûte une assurance pro ?, FAQ assurance professionnelle, Glossaire, Prévention des risques, RC pro ou multirisque ?
- **Devis et mise en relation** (4 pages): Demander des devis, Diagnostic des besoins en assurance, Être rappelé
- **Aide et contact** (5 pages): Nous contacter, Où obtenir mes attestations et contrats ?, Suivre ma demande, À qui déclarer un sinistre ?
- **À propos et informations légales** (9 pages): Accessibilité, Comment fonctionne Comparateur Pro ?, Gestion des cookies, Mentions légales, Partenaires et transparence, Politique de confidentialité, Qui sommes-nous ?, Réclamations et médiation

### Modélisation recommandée (sans produire 111 gabarits copiés)
- Accueil / orientation : besoin, métier, profil entreprise, univers, CTA de demande.
- Hub rubrique et hub univers : structure de découverte et liens vers sous-catégories.
- Catégorie produit / offre : intention, éléments à comparer documentés, FAQ spécifique, renvoi/formulaire adapté.
- Page métier / secteur et profil d’entreprise : risques et parcours correspondants, rédaction propre à l’intention.
- Page besoin / diagnostic progressif : questions conditionnelles, uniquement les données utiles, parcours vers destination correspondante.
- Guide / conseil : réponse éditoriale validée, maillage vers offres pertinentes, pas de promesse tarifaire non étayée.
- Conversion / contact / assistance : formulaire et statut réel de transmission, distinction demandes commerciales et service client.
- Information légale / transparence / confidentialité / cookies / réclamations / accessibilité : contenu validé juridiquement et opérationnellement.

## 5. Mapping des LP SEA existantes — à préserver
Ces quatre destinations sont les seules URL LP explicitement données dans le classeur. Les paramètres `ltm_source`, `ltm_category`, `ltm_typ` font partie de l’URL donnée et doivent rester intacts. Le mapping est intitulé “fournie – à valider” dans le classeur ; vérifier contenu réel, destination active, formulaire, tracking, consentement, indexabilité, routage et éventuelles redirections avant raccordement.

| Page / intention de destination | URL proposée dans l’arborescence | URL LP existante (copie exacte du classeur) | Action proposée par le classeur / réserve |
|---|---|---|---|
| Assurances à comparer › Protection sociale › Protection sociale individuelle (TNS) › Loi Madelin – protection sociale des TNS | /assurances/sante-prevoyance/loi-madelin | https://www.comparateurpro.fr/assurance-tns-pro-v2-adw?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres. |
| Assurances à comparer › Protection sociale › Protection sociale collective | /assurances/sante-prevoyance/protection-sociale-collective | https://www.comparateurpro.fr/protection-sociale-collective/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres. |
| Votre métier › Services, conseil et numérique › Consultant | /metiers/services-conseil/consultant | https://www.comparateurpro.fr/assurance-consultant-societe-conseil-v2/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres. |
| Votre métier › Agriculture | /metiers/agriculture | https://www.comparateurpro.fr/assurance/agriculteur?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | Réutiliser la LP SEA existante pour générer et transmettre une demande qualifiée à un partenaire ; conserver l’URL et les paramètres. |

**Aucune nouvelle URL de campagne ni redirection n’est décidée dans cet audit.** Pour les 68 statuts « LP à identifier », établir une table d’investigation avant développement (URL en service, propriétaire, campagne, paramètres, formulaire/champs, endpoint, consentement, événements, SEO/canonical, décision validée).

## 6. Parcours par besoin (onglet 3)
| Entrée / raccourci | Destination proposée | LP SEA connue | Priorité | Qualification / CTA |
|---|---|---|---|---|
| Assurer mon entreprise | /assurances/activite-professionnelle | — | P1 | Orienter par risque et métier ; demander des devis. |
| Assurer mes locaux | /assurances/multirisque-pro/locaux-professionnels | — | P1 | Type de local, propriétaire/locataire, activité ; formulaire prérempli. |
| Couvrir ma responsabilité | /assurances/rc-pro | — | P1 | Activité, nature du risque, garanties recherchées. |
| Protéger mes salariés | /assurances/sante-prevoyance/protection-sociale-collective | https://www.comparateurpro.fr/protection-sociale-collective/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | P1 | Effectif, besoins santé/prévoyance, échéance. |
| Me protéger en tant que dirigeant | /assurances/sante-prevoyance | https://www.comparateurpro.fr/assurance-tns-pro-v2-adw?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories | P1 | Statut du dirigeant, protection santé/prévoyance ; distinguer PER. |
| Préparer ma retraite | /assurances/epargne-retraite/per-individuel | — | P1 | Orienter vers la LP PER si disponible ; demander un rendez-vous. |
| Changer d’assurance | /besoins/changer-assurance-professionnelle | — | P1 | Contrat, raison, échéance et besoin. |
| Renouveler mon assurance | /besoins/renouvellement-assurance-professionnelle | — | P1 | Échéance et type de contrat. |
| Créer mon entreprise | /entreprises/creation-entreprise | — | P1 | Statut, activité, date de création, locaux et besoins. |
| Comparer les tarifs | /conseils/prix-assurance-pro | — | P1 | Orienter vers les devis existants ; aucune promesse de prix instantané. |
| Assurance après résiliation | /besoins/assurance-apres-resiliation | — | P2 | Vérifier l’appétence partenaire et les critères de qualification. |
| Assurer plusieurs établissements | /besoins/assurance-multi-etablissements | — | P2 | Nombre et type de sites, risque, multi-établissements. |
| Diagnostic des besoins | /contact/diagnostic-assurances | — | P1 | Étape 1 activité ; 2 taille et statut ; 3 locaux, besoins ; 4 coordonnées et transmission ; confirmation. |
| Besoin complémentaire (optionnel) | /contact/diagnostic-assurances | — | P1 | Proposer des besoins complémentaires pertinents, non présélectionnés ; demande distincte selon information et accord. |
| Règle UX | — | — | — | Raccourcis depuis l’accueil et méga-menu ; pas de page dupliquée par raccourci. Accès direct aux LP SEA. |

Le tableau contient 15 lignes renseignées : 13 intentions avec destination, une proposition de besoin complémentaire optionnel qui réutilise le diagnostic, et une règle UX. Le cahier des charges DOCX parle de « 16 entrées et destinations » : ce décompte ne correspond pas au tableau Excel (15 lignes de données, dont la règle UX) ; faire confirmer la liste faisant foi avant d’ajouter une entrée. Le besoin complémentaire et la règle UX ne constituent pas des pages en plus.

## 7. Stratégie et recommandations de l’onglet 2
- **P1 – lancement** — 56 pages prioritaires proposées. À valider selon les offres des partenaires et les performances.
- **P2 – enrichissement** — 55 extensions possibles. À prioriser selon la demande SEA, l’acceptation et la rentabilité des leads.
- **Architecture SEO** — Une URL canonique par produit, liens depuis les pages métiers et profils ; éviter le contenu dupliqué. Les URLs sont des propositions.
- **Intégration des LP SEA** — Rattacher les LP à l’univers et à l’offre correspondante, en conservant leurs URL et paramètres SEA. La colonne E reste une URL cible indicative ; la colonne J contient les URL SEA existantes.
- **Inventaire des LP** — 4 LP fournies (protection sociale individuelle TNS, protection sociale collective, agriculteur, IARD conseil) : rapprochement effectué sur la base des intitulés et URLs. Contenu et parcours à valider avant intégration.
- **Navigation et conversion** — Accueil et rubriques = orientation ; LP = qualification et collecte de leads transmis aux assureurs partenaires. Les assureurs établissent les conditions de l’offre et gèrent les contrats.
- **Migration éventuelle** — Si une URL doit changer, établir une correspondance ancienne/nouvelle URL ; vérifier les campagnes, les paramètres de suivi, les redirections et le fonctionnement des formulaires avant publication.
- **Indexation** — Décider au cas par cas si une LP mérite d’être indexée ou doit rester dédiée aux campagnes. Contrôler les doublons, les liens internes et les pages canoniques.
- **Recette SEA** — Vérifier les liens et destinations publicitaires, la mesure des leads, le consentement, le suivi des conversions et l’affichage mobile ; ne pas modifier les campagnes avant validation.
- **Loi Madelin – fiscalité** — https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006307458
- **Retraite Madelin** — https://www.impots.gouv.fr/particulier/questions/je-cotise-un-contrat-madelin-quel-est-mon-avantage-fiscal
- **Positionnement Comparateur Pro** — Génération de leads qualifiés pour des assureurs partenaires ; ne pas se présenter comme assureur, promettre des devis instantanés ou un comparatif exhaustif sans capacité avérée.
- **Transparence du service** — https://www.economie.gouv.fr/particuliers/emprunter-et-sassurer/comparateurs-en-ligne-quelles-sont-les-obligations-dinformation
- **Hiérarchie à quatre niveaux** — Trois univers dans Assurances à comparer. Deux nouvelles pages univers (activité et protection sociale) et promotion de la page Épargne, retraite et patrimoine déjà existante. Ne pas modifier les URL des offres ni des LP existantes. Accès direct aux offres via le méga-menu.
- **Segmentation des locaux professionnels** — Quatre sous-pages : local commercial, entrepôt, usine et bureaux. Formulaire mutualisé avec type de local prérempli ; routage selon les critères d’acceptation des partenaires. Priorités indicatives ; vérifier les LP existantes et la demande SEA.
- **Optimisation de la génération de leads** — Entrée Votre besoin et raccourcis vers les pages existantes ; diagnostic progressif ; distinction individuelle/collective ; nouveaux secteurs et intentions à valider. Voir onglets Parcours par besoin et Pilotage des leads.
- **Pilotage économique** — Mesurer les leads acceptés et facturables, pas uniquement les formulaires ; renseigner des données comparables par période et LP. Priorités indicatives faute de données SEA et critères partenaires.
- **Source Google Ads** — https://support.google.com/google-ads/answer/2998031

### Lecture du benchmark externe
- Le document benchmark relève comme patterns : hubs produits, segmentation par profil/taille, contenus sur les obligations, preuves vérifiables, CTA et formulaires réduisant la friction. Cela inspire la conception, mais **ne valide pas** les offres, prix, garanties ou preuves de Comparateur Pro.
- Le document cite de l’information réglementaire (dont Madelin, contrats anciens et comparateurs) : la rédaction et les références doivent être vérifiées à la date de mise en ligne et validées par un responsable juridique/métier.
- Interdiction de reprendre les claims concurrents (prix, délais, volumes, notes, labels) comme arguments de Comparateur Pro.

## 8. Pilotage des leads (onglet 4)
- Tableau de 80 lignes de parcours/offres renseignées (sur 111 pages au total ; 119 lignes de saisie supplémentaires sont vides), colonnes : priorité, URL, URL SEA, période, volume recherche, partenaires actifs, clics SEA, dépense, leads collectés/acceptés/facturés, prix net par lead, autres coûts variables et ratios (CPC, taux de conversion, CPL collecté/accepté, CA, marge contributive, taux de marge). Le périmètre exact des 31 pages non reprises dans ce tableau doit être clarifié si l’objectif est un pilotage de toutes les pages.
- Les champs de performance et d’économie sont vides sur toutes les lignes analysées. Le tableur contient des formules de calcul, mais pas de métriques sources : il ne permet pas de décider du ROI ni de l’ordre P1/P2 au-delà de la priorité éditoriale déclarée.
- La mesure cible doit aller au-delà des formulaires soumis : retours CRM partenaires sur acceptation, facturation et marge, avec une clé de rapprochement et une période communes. Les règles de retour et la granularité ne sont pas spécifiées.
- Les événements GA4/GTM demandés dans le cahier des charges doivent être spécifiés (noms, paramètres non personnels, consentement, sources de vérité). Aucune donnée personnelle ne doit aller dans Analytics.

## 9. Incohérences, ambiguïtés et risques constatés
1. **Le classeur appelle “LP existantes” quatre URL, mais ne fournit ni inventaire technique ni preuves d’état actuel.** La feuille les qualifie elle-même “fournie – à valider”. Ce sont des références à contrôler, pas une preuve que formulaires et tracking marchent encore.
2. **La granularité des statuts est hétérogène.** “LP à identifier”, “LP associée”, “LP fournie”, “parcours à identifier/développer”, “hors mapping LP direct” ne définissent pas l’étape d’approbation, le responsable ou le statut de validation. Les 68 identifications manquantes sont un risque de périmètre majeur.
3. **URLs de pages ≠ URLs des LP SEA.** La feuille sépare bien l’URL proposée de l’URL SEA, et le benchmark insiste à ne pas changer les routes existantes. Il faut décider route par route : page SEO d’orientation, LP existante conservée, canonique/indexation, et éventuel mapping/migration validé.
4. **Le CTA de la page métier Consultant renvoie au même univers IARD que les produits, mais le mapping doit rester à la page Consultant.** Aucun amalgame ne doit être fait entre pages secteurs et pages assurance.
5. **La politique de couverture des locaux varie en niveau de priorité** : quatre types de locaux cités, P1 pour local commercial/entrepôt/bureaux, P2 pour usine/industriel et PNO ; ces priorités sont présentées comme indicatives à confirmer sur l’appétence et le SEA.
6. **Indicateurs économiques absents** : pas de partenaires actifs/critères d’acceptation, volumes, taux, prix nets, coûts, revenu ou marge. Impossible de valider la priorisation business ou les seuils lead acceptables.
7. **Aucune donnée de marque ou de contenu existant** dans le dépôt. La direction artistique ne peut être garantie fidèle à une marque réelle avant réception du logo, charte et éléments approuvés.
8. **Rôle légal exact et obligations de transparence non définis** : le classeur demande une page “partenaires et transparence” et cite les obligations des comparateurs. À valider selon le modèle de rémunération, l’intermédiation réelle, les partenaires et le statut juridique.
9. **Périmètre du formulaire/CRM non opérable sans schéma** : aucune API, endpoint, authentification, contrat de champs, politique de rétention ou réponse de succès/erreur HelloLead n’est fournie. La transmission ne pourra pas être déclarée fonctionnelle sans accès/test réel.
10. **Pages aide après-vente** (suivi demande, sinistre, attestations/contrats) peuvent dépendre des assureurs ou d’un espace client externe. Les destinations et responsabilités ne sont pas indiquées ; ne pas donner l’impression que Comparateur Pro administre les contrats.
11. **Indexation pas décidée par page** : le classeur prescrit une décision au cas par cas et non-indexation automatique des LP SEA, mais ne contient pas de matrice index/noindex/canonical.
12. **Comptage des parcours discordant entre sources** : le tableau Excel « Parcours par besoin » contient 15 lignes de données dont une règle UX, soit 13 destinations/intents et une ligne de besoin complémentaire optionnel qui réutilise le diagnostic ; le cahier des charges DOCX demande de reprendre « 16 entrées ». Faire confirmer si une entrée manque dans l’Excel avant de la créer.
13. **Liste des protections dans le brief et arborescence** : le brief cite RC pro, multirisque, locaux, construction, véhicules, cyber et protection juridique, qui figurent bien dans l’arbre ; la protection sociale et retraite sont aussi prévues. Le menu principal a bien cinq entrées, tandis que le fichier conserve 9 rubriques total. Ne pas rabattre les 9 rubriques dans le menu principal.

## 10. Informations et validations nécessaires avant conception/developpement
### Bloquants d’intégration et conformité
- Accès technique et documentation de HelloLead (API ou autre mécanisme autorisé), schéma exact des champs/valeurs, routage par produit, statuts de retour et bac à sable; confirmation d’environnement et conditions de traitement.
- Export ou accès aux 4 LP et à toutes les autres URL/campagnes réellement actives : redirections, champs, validations, scripts, balises, paramètres additionnels (gclid/msclkid compris), consentement, réponses réseau et conversions.
- Validation de la finalité, bases/mentions de traitement, consentement requis, durée de conservation, destinataires/partenaires, rôle de Comparateur Pro et textes juridiques/cookies/réclamations.
- Confirmation par produit et segment : partenaires réellement actifs, appétence, régions/métiers acceptés, critères d’éligibilité et données minimales demandées; éviter les promesses et garanties non documentées.
### Contenu / expérience / pilotage
- Logo, charte typographique/couleurs, photos autorisées, icônes et ton; éventuelles contraintes de marque.
- Pour chaque page : H1/valeur différenciante, points de comparaison réellement disponibles, exclusions/garanties uniquement sur sources partenaires, FAQ et liens de destination; validation éditoriale métier et juridique.
- Matrice P1/P2 de lancement confirmée par propriétaires métier/SEA/partenaires; ordre à ajuster ensuite selon les données commerciales réelles.
- KPI et définitions (lead collecté, rejeté, accepté, facturé, doublon, délai de retour, prix net et coûts), IDs de rapprochement et accès à données agrégées.
- GTM/GA4 : conteneur, consentement, nomenclature d’événements, règles d’attribution, domaines/cross-domain éventuels et interdiction d’événements/paramètres contenant des PII.
- Destination existante pour assistance, téléphone/rappel si disponible, et conditions opérationnelles pour annoncer un contact humain.

## 11. Recommandation d’architecture (décision non destructive)
Conserver les 111 lignes et les URL proposées comme **registre de routes**, sans les confondre avec les destinations SEA. La source éditoriale doit rester séparée des templates. Une page reçoit son modèle selon son type et son intention, puis son contenu unique tiré/validé par métier. Le méga-menu présente des hubs et raccourcis sélectionnés (pas les 111 liens d’un seul bloc) ; l’accès direct aux LP SEA connues reste contextuel et sans détour inutile. Un registre versionné associe pour chaque URL proposée : modèle, canonical/noindex à valider, destination SEA, paramètres, P1/P2, statut de contenu, formulaire/endpoint et propriétaire de validation.

## 12. Plan de réalisation proposé après validation
### Phase 1 — Audit (terminée, présent rapport)
Inventaire intégral, quatre onglets analysés, statuts LP recensés, risques et validations consignés. Aucune page/code modifié.
### Phase 2 — Conception
1. Atelier de validation architecture/routes/priorités et mise à jour du registre sans suppression d’URL.
2. Inventaire/test des LP et tableau old/new URL si migration envisagée ; approbation explicite avant changement.
3. Arborescence de menu et parcours mobile/clavier; wireframes accueil + modèles univers, produit, métier/secteur, profil, besoin, guide, conversion, information.
4. Design system fondé sur les actifs de marque réels, règles responsive/accessibilité et spécifications des composants.
5. Matrices contenu/SEO par page, objectifs de conversion, FAQ, maillage, décision d’indexation et source métier à valider.
6. Spécifications par formulaire/LP, champs conditionnels, consentement, états d’erreur/succès, contrat CRM, tracking et événements sans PII.
### Phase 3 — Développement
1. Architecture front légère et routes/données séparées; menu/header/footer, liens et conservation des paramètres UTM/ltm et identifiants publicitaires.
2. Accueil, hubs des trois univers, modèles différenciés; mise en place par lots P1 puis P2 en conservant les 111 pages au périmètre validé.
3. Parcours diagnostique et formulaires contextualisés ; adaptateur HelloLead isolé. Aucun faux endpoint/succès : intégration activée seulement après tests réels autorisés.
4. Reprise/intégration LP sans modifier URL, formulaires/scripts et tracking non validés; indexation définie page par page.
5. SEO technique : metas canoniques, sitemap, robots, données structurées pertinentes, gestion 404/redirects documentée.
### Phase 4 — Contrôle qualité
Tests des 111 routes/liens, desktop/mobile/clavier, champs/validation/doubles envois, consentement, erreurs serveur réelles, paramètres de campagne, événements sans PII, SEO/canonicals/robots, 404, performance et accessibilité. Résultats reproductibles consignés dans un rapport.
### Phase 5 — Livraison
Sources autonomes, documentation de déploiement/configuration, inventaire URL/LP, décisions indexation, rapport QA, liste des connexions manquantes et limites connues. Toute publication, migration de campagne, dépense ou envoi de données réelles demeure soumise à validation explicite.

## 13. Conclusion / décision attendue
Le cadrage fourni est suffisamment complet pour engager la conception **après validation du présent audit**, mais insuffisant pour publier des leads réels ou promettre une intégration CRM/SEA achevée. Décisions attendues : (1) valider les 111 routes et la navigation sans suppression, (2) confirmer P1/P2 ou signaler les arbitrages, (3) fournir/valider les accès et contenus des LP existantes, (4) confirmer identité de marque et interlocuteurs métier/juridique, (5) fournir les spécifications HelloLead et de tracking. Une fois ces points cadrés, la phase 2 peut débuter sans inventer les éléments manquants.
