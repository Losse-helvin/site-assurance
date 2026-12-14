# Conception — Comparateur Pro

## Direction artistique

Le logo fourni est la référence visuelle disponible : logotype noir, accent jaune sur « pro » et fond bleu-gris. L’interface reprend cette palette avec un bleu-gris de navigation, du jaune réservé aux actions/repères, une base ivoire, des surfaces blanches et une typographie sans-serif système. Aucune marque, preuve, photographie ou promesse concurrente n’est inventée.

### Jetons centraux

| Usage | Valeur / règle |
|---|---|
| Encre principale | `#152124` |
| Bleu-gris marque / navigation | `#4D686E` |
| Bleu-gris profond | `#31494F` |
| Accent logo / action | `#F3D200` |
| Fond ivoire | `#F8F8F5` |
| Texte secondaire | `#647174` |
| Traits | `#DFE5E2` |
| Rayon de cartes | 12–22 px selon importance |
| Conteneur de lecture | ~1 200 px, espaces réduits sur mobile |
| Focus clavier | halo jaune à contraste élevé |
| Typographies | piles locales `Manrope/DM Sans/Arial` avec repli système; aucune police distante obligatoire |

## Structure des modèles

L’URL et l’intention choisissent le modèle; les données Excel gardent titre, niveau, type, priorité, objectif, CTA, URL SEA, rapprochement et point de contrôle SEO.

1. **Accueil** — outil d’orientation par besoin, métier, profil et univers; explication du rôle; accès aux conseils et au diagnostic.
2. **Rubrique / listing** — index ordonné des enfants de l’arborescence, sans liste monolithique.
3. **Univers** — hub d’orientation vers les catégories liées par hiérarchie métier (y compris lorsque le slug ne reflète pas la branche, ex. l’activité professionnelle).
4. **Catégorie / offre / mise en relation** — présentation de l’intention issue de la feuille, prochaines questions, CTA contextualisé, éventuel lien direct vers LP déjà référencée.
5. **Métier / secteur / profil entreprise** — fil d’Ariane et liens associés, sans ajouter de garantie non fournie.
6. **Besoin** — accès à la branche correspondante et au diagnostic progressif.
7. **Guide** — sommaire, espace éditorial et encart de précaution; la validation réglementaire est nécessaire avant indexation.
8. **Conversion** — diagnostic à étapes, demande de devis ou rappel; actuellement démonstration sans endpoint.
9. **Assistance / information légale** — modèle distinct avec contenus explicitement laissés en attente quand le fonctionnement réel n’est pas fourni.

## Wireframes décrits

### Accueil desktop

1. En-tête compact : logo, cinq commandes de navigation avec panneaux, recherche et CTA.
2. Hero en deux colonnes : promesse sobre à gauche, carte d’orientation courte à droite; avertissement de rôle sous les CTA.
3. Bandeau de segmentation professionnelle.
4. Trois univers visuellement différenciés.
5. Entrées « besoin » en grille, puis secteurs/métiers.
6. Fonctionnement en trois étapes sur fond bleu-gris, avec limite de disponibilité explicitée.
7. Réassurance fondée sur le rôle et la transparence (pas de chiffres/avis non sourcés).
8. Guides, CTA de diagnostic et pied de page complet.

### Page catégorie / univers

Fil d’Ariane → titre/intention issus du classeur → CTA contextualisé → sous-catégories liées par la hiérarchie de source → éléments à clarifier avec les assureurs → liens internes → FAQ prudente → prochaine étape.

### Page métier / profil

Fil d’Ariane → activité → besoin professionnel fourni dans le classeur → orientation vers catégories pertinentes → limites de l’orientation → CTA → liens connexes.

### Formulaire mobile

Un champ ou un petit groupe par écran; progression lisible; retour; erreur en contexte; bouton pleine largeur; coordonnées et texte de consentement séparés du reste. Le texte de consentement reste marqué à valider et le parcours affiche un avertissement avant toute saisie réelle.

## Bibliothèque de composants livrée

Header, méga-menu clavier, panneau mobile, recherche, fil d’Ariane, boutons, hero, cartes d’univers, cartes de page, grille de besoins, réassurance, étapes de fonctionnement, accordéons FAQ natifs, formulaires, progress bar, notifications de blocage, footer, bannière de choix analytics, 404.

Le menu se limite aux cinq entrées définies. Les pages secondaires d’aide/légales sont placées dans le footer et les contextes appropriés.

## Accessibilité et responsive

Le CSS est mobile-first sur les points d’usage des formulaires; zones tactiles, labels, focus visibles, lien de saut, titres sémantiques, détails/summary natifs, navigation au clavier et `prefers-reduced-motion` sont prévus. Un test manuel avec lecteur d’écran, zoom 200 %, contraste AA et vraie largeur mobile reste à réaliser avant lancement.

## Limite éditoriale assumée

`data/pages.js` conserve le contenu source pour chacune des 111 URLs. Les modules réutilisés évitent la duplication de code; ils ne remplacent pas la rédaction métier spécifique. Les routes restent non indexables tant que les contenus, garanties/critères, FAQ, liens partenaires et métadonnées n’ont pas été individualisés puis approuvés. C’est un verrou volontaire contre les pages SEO artificiellement dupliquées.
