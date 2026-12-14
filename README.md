# Comparateur Pro — mini-site statique

## Lancer localement

Prérequis : Node.js 20+ (aucune dépendance npm tierce requise).

```sh
npm run dev
```

Le serveur de prévisualisation écoute sur `0.0.0.0:4173` et expose les 111 routes sous forme de pages statiques. Contrôles rapides :

```sh
npm run build
npm run check
```

Le build écrit le site autonome dans `dist/` (généré, non versionné). Déploiement sur un hébergement statique : publier le contenu de `dist/` à la racine du domaine, en conservant les répertoires et URLs. Les pages existent physiquement dans leur répertoire (`/chemin/index.html`) ; aucune réécriture de routes n’est nécessaire.

Pour préparer les métadonnées publiques après confirmation du domaine :

```sh
PUBLIC_ORIGIN=https://domaine-confirme.example npm run build
```

`PUBLIC_ORIGIN` doit être l’origine publique réelle, sans chemin. L’indexation reste désactivée tant que `indexApproved` n’a pas été explicitement validé page par page dans `data/pages.js`. Le sitemap est émis à partir des pages approuvées seulement. **Ne pas activer l’indexation avant validation du domaine, des contenus, canonicals, règles SEA et mentions légales.**

## Arborescence du projet

- `index.html` : shell accessible et points d’entrée.
- `css/style.css` : design system, composants et responsive.
- `js/app.js` : rendu des modèles et des pages.
- `js/navigation.js` : méga-menu, menu mobile et conservation des paramètres de campagne.
- `js/forms.js` : parcours progressif et validations côté interface.
- `js/tracking.js` : liste blanche des paramètres de campagne, consentement et interface dataLayer.
- `data/pages.js` : export des 111 pages de la feuille Excel (hiérarchie, URL, priorité, contenu fourni, CTA, LP SEA, statut, SEO).
- `scripts/sync-pages-from-xlsx.py` : synchronisation reproductible de `data/pages.js` depuis le classeur (outil éditorial optionnel; `python -m pip install -r scripts/requirements-xlsx-sync.txt`).
- `data/navigation.js` : navigation principale et sélections du méga-menu.
- `data/legal-references.js` : liens vers les pages juridiques sources fournies par le client.
- `data/legal-content.js` : transcription structurée des textes juridiques fournis par le client, pour les deux routes légales; actualité et cohérence opérationnelle à valider avant production.
- `img/logo-comparateur-pro.png` : logo fourni par le client.
- `scripts/build.mjs` : export statique, métadonnées, robots, sitemap et manifeste.
- `scripts/dev-server.mjs` : serveur local de prévisualisation sur `0.0.0.0`.
- `scripts/validate.mjs` : contrôles de cohérence sans dépendances.
- `scripts/export-url-map.mjs` / `docs/url-mapping.csv` : export des 111 URL en table de correspondance.
- `docs/conception.md` : design system, modèles et wireframes textuels.
- `docs/integration.md` : contraintes HelloLead, SEA, consentement, tracking et indexation.
- `docs/qa-report.md` : recette automatisée réalisée et validations manuelles restantes.
- `AUDIT_PHASE_1_COMPARATEUR_PRO.md` : audit source de référence et points d’attente.

## État réel des intégrations

- Les pages et parcours sont navigables, mais leurs contenus éditoriaux sont des bases de travail dérivées du classeur, pas une validation métier ou juridique.
- Les formulaires sont en **mode démonstration** : validation et progression locales; aucune donnée n’est transmise. Les messages l’indiquent explicitement. Ne pas y saisir de vraies coordonnées.
- HelloLead n’est pas connecté. Aucun endpoint, secret, adaptateur réseau, stockage de lead ou succès fictif n’est embarqué.
- Le chargement GTM est neutralisé tant qu’un ID validé n’est pas fourni; aucun événement ne part sans consentement analytics. Aucun champ personnel n’est accepté par la couche de tracking.
- Les quatre LP SEA du classeur sont conservées exactement dans `data/pages.js`. Leur état en production, contenu/formulaire et paramètres de tracking doivent être contrôlés avant raccordement.
- Toutes les pages restent `noindex,follow` par défaut; aucune page n’est dans le sitemap de déploiement tant que la stratégie SEO et l’origine publique ne sont pas approuvées.

Les validations bloquantes et décisions métier sont listées dans `docs/integration.md` et dans le rapport d’audit.
