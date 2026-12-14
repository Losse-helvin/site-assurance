# Recette technique — état de prévisualisation

## Contrôles exécutés

- `node --check` sur les modules JS et scripts de build/serveur : réussi.
- `npm run build` : 111 routes statiques générées; 0 page publiée dans le sitemap par défaut; `PUBLIC_ORIGIN` non défini.
- `npm run check` : réussi — 111 URL uniques, 56 P1, 55 P2, 5 entrées de navigation, routes physiques présentes, H1/titles/noindex présents, liens internes du HTML statique contrôlés contre l’inventaire, liens de navigation rattachés à l’inventaire, clés de tracking obligatoires présentes, aucun endpoint fictif.
- Requêtes HTTP de recette sur accueil, hubs assurances/métiers/entreprise/besoins/conseils, une page produit, une page métier, formulaire diagnostic/rappel et page légale : 200.
- URL inconnue : 404.
- Route avec `ltm_source`, `ltm_category` et `ltm_typ` : servie et maintenue non indexable.
- Les deux textes juridiques fournis et confirmés applicables par le client sont transcrits dans les routes internes; les liens sources sont présents. Leur version live et leur concordance avec les traitements réellement actifs restent à vérifier.
- Build sans chargement de dépendances npm tierces; logo chargé depuis le dossier local.

## À réaliser avant production

- Test manuel navigateurs desktop/mobile, menu clavier, accordéons, zoom et lecteur d’écran.
- Mesures de performance sur le domaine final (LCP/CLS/INP) et contrôle de contraste WCAG avec les couleurs rendues.
- Test d’intégration CRM en bac à sable dès que contrat d’API/accès autorisés seront disponibles.
- Test réel de bout en bout des quatre LP SEA, scripts, champs et paramètres sur environnement autorisé.
- Relecture métier/juridique de toutes les pages, FAQ, formulaires, mentions et textes de consentement.
- Matrice d’indexation/canonical et validation du domaine avant activation sitemap/robots public.

Les contrôles automatisés garantissent la cohérence du registre et des routes, pas la qualité contractuelle ni l’acceptabilité commerciale des offres.
