# Comptabilité approfondie · site de révision

Site de révision de comptabilité approfondie, chapitres 1 à 4 (L3, Magistère Finance, Paris 1).

**Le site :** https://tilio56richard-star.github.io/compta-approfondie/

## Ce qu'il contient

- **Plan jusqu'à l'examen** : un planning minuté, découpé en tâches (fiche par parties, flashcards, écritures, QCM, exercices, sujets blancs), avec un chronomètre pour chaque tâche, une barre de chrono visible sur toutes les pages et des tâches qui se cochent seules quand l'objectif est atteint.
- **Fiches de cours** par chapitre, avec un mode rappel qui masque les notions clés et la liste des pièges.
- **Flashcards** en répétition espacée (définitions, principes, articles du PCG, comptes, formules).
- **QCM à points négatifs** : barème réglable, mode examen ou entraînement, explication de chaque réponse.
- **Écritures à passer au journal**, corrigées automatiquement : le site dit si l'erreur vient du compte, du sens débit/crédit ou du montant, avec des indices progressifs.
- **Exercices et sujets type CC** avec corrigés, dont l'annale du CC1 2026 et un sujet blanc sur les chapitres 3 et 4, notés sur 20.
- **Fiche express** et **Mes erreurs** pour la dernière ligne droite.
- **Tuteur** : dans la version Claude du site, Claude analyse les erreurs, explique la notion et crée des QCM et des écritures sur mesure, corrigés par le site. Ici, l'onglet prépare un résumé des erreurs à coller dans une conversation avec Claude (aucune clé d'API n'est stockée dans le dépôt).

| Chapitre | Thème |
|---|---|
| 1 | Opérations liées à l'activité : facture, TVA, réductions, effets, régularisations, stocks, dépréciations |
| 2 | Immobilisations : coût d'entrée, R&D et logiciels, amortissement, dérogatoire, composants, dépréciation, cession |
| 3 | Capitaux propres : apports, augmentation de capital, IS, affectation du résultat, subventions, provisions, change |
| 4 | Emprunts : bancaires, obligataires, obligations convertibles, dettes hybrides, crédit-bail |

## Ta progression

Chaque visiteur a sa propre progression, enregistrée dans son navigateur : rien n'est envoyé sur un serveur. Pour changer d'appareil : **Plan J-3 → Transférer ma progression**, copie le code, puis colle-le sur l'autre appareil.

## Sécurité

- Site statique, sans serveur, sans compte, sans cookie ni traceur.
- Politique de sécurité du contenu (CSP) stricte : seuls les scripts du site s'exécutent, aucune connexion réseau sortante n'est permise, à part le chargement de la police Google Fonts.
- Aucun script en ligne, aucun `eval`, aucune dépendance externe en JavaScript.
- Tout ce qui est relu depuis le navigateur ou importé par code de transfert est revérifié (types, identifiants connus, valeurs bornées) et affiché comme du texte, jamais comme du code.
- Seul le propriétaire du dépôt peut modifier le site ; la branche `main` est protégée contre la suppression et la réécriture de l'historique.

## Mettre à jour le contenu

- `c1.js` à `c4.js` : le contenu de chaque chapitre (fiche, flashcards, QCM, écritures, exercices).
- `annales.js` : les sujets en conditions réelles.
- `app.js` : l'application (planning dans la constante `PLAN`).
- `lib.js` : le dictionnaire des comptes et les fonctions de mise en forme.

Après une modification d'un fichier `.js`, change son paramètre `?v=` dans `index.html` (empreinte du fichier) pour que les navigateurs chargent la nouvelle version.

Ajouter une carte ou une question ne touche pas à la progression des utilisateurs ; en retirer une décale les identifiants des suivantes dans le même chapitre.
