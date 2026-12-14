# Intégrations, SEO, SEA et mise en production — à valider

## Formulaires / HelloLead

L’interface de diagnostic comprend les étapes activité, situation/taille, besoin puis coordonnées. Le rappel a un parcours plus court avec sujet et préférence de contact. Les besoins généraux ne sont pas présélectionnés; les valeurs déjà connues par l’URL sont reprises comme contexte. Validation de l’e-mail et d’un format téléphonique français provisoire sont exécutées côté navigateur pour l’UX uniquement.

**Aucune donnée n’est envoyée ni stockée durablement dans cette version.** À la dernière étape, l’interface indique explicitement « Demande non transmise », et n’émet aucun événement de succès. La validation téléphonique devra être ajustée à la règle métier confirmée.

À recevoir avant connexion :

- endpoint officiel, environnement de test, mécanisme d’authentification et personne autorisée à l’activer;
- schéma/version du contrat de données, champs obligatoires/optionnels, enums, règles de validation, identifiant dédupliqué et réponses succès/erreurs;
- règles de routage par partenaire/offre, critères d’acceptation, délais et remontées des états accepté/facturé;
- mentions de collecte/transmission et consentement approuvés par le responsable de traitement;
- règles de rétention, gestion des droits, sécurité et politique de logs.

L’adaptateur CRM devra rester isolé dans un module séparé, ne pas exposer de secret au navigateur, ne déclarer le succès qu’après réponse réelle autorisée et traiter les doubles clics, erreurs réseau, timeout et reprise.

## LP SEA — références conservées

Les quatre URL renseignées dans le classeur sont conservées sans altération dans les pages correspondantes de `data/pages.js` :

- `/assurances/sante-prevoyance/loi-madelin` → `https://www.comparateurpro.fr/assurance-tns-pro-v2-adw?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories`
- `/assurances/sante-prevoyance/protection-sociale-collective` → `https://www.comparateurpro.fr/protection-sociale-collective/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories`
- `/metiers/services-conseil/consultant` → `https://www.comparateurpro.fr/assurance-consultant-societe-conseil-v2/?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories`
- `/metiers/agriculture` → `https://www.comparateurpro.fr/assurance/agriculteur?ltm_source=ADW&ltm_category=462&ltm_typ=typ-categories`

Le code transporte les paramètres de campagne approuvés (`ltm_source`, `ltm_category`, `ltm_typ`, UTM, `gclid`, `gbraid`, `wbraid`, `msclkid`, `fbclid`) en navigation interne et les ajoute aux destinations campagne uniquement quand ils ne sont pas déjà présents. Aucun formulaire/script historique n’est importé, aucune redirection n’est créée et aucune URL SEA n’est déclarée testée en production. Les paramètres ajoutés à une LP doivent être testés contre les règles de campagne en vigueur avant publication.

## GA4 / GTM

`js/tracking.js` contient la liste d’événements prévue et une couche `dataLayer` consentie : page view, clic CTA, ouverture/début/étape/erreur de formulaire, et retours CRM lead qualifié/accepté/facturé. Ces derniers événements ne peuvent être émis qu’après une intégration réelle.

L’ID GTM est vide par conception. Rien ne charge vers GA4/GTM tant que le conteneur, la politique de consentement et la nomenclature ne sont pas approuvés. Aucun champ de formulaire, nom, e-mail, téléphone ou donnée libre n’entre dans les événements.

## Indexation / canonicals / sitemap

- Les 111 pages sont en `noindex,follow` et `indexApproved:false` par défaut.
- Pas de canonical public tant que le domaine final est inconnu.
- `npm run build` génère le sitemap seulement à partir des routes explicitement approuvées **et** d’un `PUBLIC_ORIGIN` confirmé.
- La décision doit distinguer pages éditoriales indexables, pages à enrichir, LP dédiées SEA, redirections et URLs canoniques.
- Ne pas inclure les LP dans le sitemap automatiquement. Ne pas modifier d’URL SEA existante.

## Références juridiques fournies par le client

Les URL ci-dessous ont été fournies comme références et leur applicabilité au mini-site a été confirmée par le client. Le texte qu’il a collé a été transcrit dans les deux routes internes avec la structure, les titres, coordonnées, durées, bases légales et liens fournis; les liens internes vers les deux pages juridiques pointent désormais vers les routes du mini-site. Le contenu n’a pas été vérifié contre la version en ligne. Avant toute mise en production, confirmer l’actualité des informations et la concordance de chaque traitement décrit avec les fonctionnalités réellement actives (notamment formulaires, partenaires, cookies, appels et retours CRM).

- Mentions légales : https://www.comparateurpro.fr/mentions-legales/
- Confidentialité / données personnelles : https://www.comparateurpro.fr/politique-de-confidentialite-donnees-personnelles/

## Contrôles avant lancement

1. Confronter les destinations SEA réelles aux 4 références du classeur; recenser les 68 rapprochements encore inconnus.
2. Tester les paramètres entrants/sortants depuis une campagne et vérifier la mesure sur l’endpoint en environnement de test.
3. Faire valider textes, consentements, mentions et transferts aux partenaires.
4. Tester mobile, clavier, messages de validation, états d’échec CRM et protections de doubles envois.
5. Valider le domaine, HTTPS, headers de sécurité, robots, sitemap, canonicals et matrice d’indexation.
6. Rejouer les 111 routes, liens internes, 404 et événements analytics dans une recette enregistrée.
