# GROCERVO

Des jeux de réflexion. Premier jeu, ORAPA : une mine cachée de 10 × 8 cases, des ondes envoyées depuis le bord, et des gemmes à retrouver.

Site : https://titouanlrdn.github.io/filon/ (GitHub Pages, branche `main`, racine)

- `index.html` : tout le jeu ; `sw.js` : ouverture hors connexion ; `rubik.woff2` : police Rubik (licence OFL).
- `compte.js` : connexion et sauvegarde en ligne (Supabase, projet « Chrono », table `grocervo`, une ligne par compte protégée par RLS).
- Données : d'abord dans l'appareil (`localStorage`), puis fusionnées avec la version en ligne quand on est connecté.
- Tests : `node --test tests/*.cjs`
- À chaque publication, augmenter le numéro dans `index.html` (`VERSION`), `version.json` et `sw.js`.

## Versions

1. Création du jeu
2. Départ à 4 gemmes
3. Historique
4. Question sur une case (retirée ensuite)
5. Glisser-déposer, flèches de sortie, cases barrées
6. Onglet Création
7. Suppositions, tourner et retourner
8. Bouton « Voir la solution »
9. Flèches à l'entrée
10. Étoiles de la route corrigées
11. Contact permis par les bords droits
12. GitHub Pages, installation sur le téléphone, bouton de mise à jour
13. Premier appui pour sélectionner une gemme, deuxième pour la tourner
14. L'appli s'appelle ORAPA (avant : Filon) ; l'adresse ne change pas
15. Nouveau logo : gemmes à facettes sur fond bleu foncé
16. Logo : les sept pièces du jeu, assemblées en carré
17. Rappel des mélanges de couleurs pendant la partie
18. Tourniquet : nouvelle pierre, couche « Le tourbillon » (niveaux 41 à 48), Libre et Création
19. 100 niveaux en dix couches, grilles de 7 × 6 à 12 × 10
20. Bouton « Recommencer » : la même mine ou une autre
21. En fin de partie : faire essayer la même mine à quelqu'un d'autre
22. Mine fixe par niveau et premier score définitif, codes de mine pour les défis
23. Remise à zéro de la route pour tout le monde (mines communes), onglet Stats
24. Bouton Quitter dans toutes les parties, partie hors route gardée en attente
25. Flèche à deux pointes réservée aux ondes qui reviennent au même point ; l'heure du téléphone ne recouvre plus le jeu
26. Trajets en fin de partie : l'onde change de couleur à chaque gemme touchée
27. Mode Impossible : grille 12 x 14, seize pierres, deux erreurs au plus
28. Impossible : pierres spéciales au choix (transparentes, noires, tourniquets)
29. Quatre nouvelles tailles (trapèze, équerre, chevron, hexagone) ; niveaux 41 à 100 refaits, 1 à 40 inchangés
30. 140 niveaux : nouvelles tailles introduites une par une dès le 41, puis combinées ; 1 à 40 inchangés
31. Code de la mine en haut à gauche, copié d'un appui ; vérification des pièces posées dans les parties difficiles
32. Accueil à deux chemins : Classique et Problèmes (80 problèmes à solution unique, rayons donnés) ; proposer sa grille : gagné ou perdu, avec les pièces mal placées ; Impossible passe dans Libre (grille géante, très difficile)
33. 150 niveaux classiques (141 à 150 : grilles immenses, jusqu'à 24 x 28) et 150 problèmes (81 à 150 : grilles serrées, beaucoup de rebonds) ; niveaux 1 à 140 et problèmes 1 à 80 inchangés
34. Problèmes refaits : 15 séries, une nouvelle règle par série, seule puis ajoutée aux précédentes, grilles de plus en plus grandes ; anciens scores des problèmes effacés ; les réglages du mode libre ne remontent plus en haut
35. L'appli devient GROCERVO : accueil des jeux (ORAPA est le premier), icône cerveau, comptes e-mail / mot de passe et sauvegarde en ligne (table `grocervo` du projet Supabase « Chrono »), onglet Compte et réglages
36. Temps passé : par jeu (accueil, stats d'ORAPA) et total sur l'appli dans Compte et réglages
37. Nouvel accueil (cartes horizontales), socle commun des jeux (`jeux/commun.js`), Bloc en 3D avec 150 niveaux
38. Aiguillages : 150 réseaux de trains (leviers, départs décalés, vitesses, horaires). Bloc : 2 à 4 fois le minimum de coups selon le niveau, et les coups se cumulent après une chute ou « Recommencer »
39. Aiguillages refait : pièces dorées qui pivotent, gares de départ et d'arrivée, deux trains dès le premier niveau. Nouveaux jeux : Pièces et Brochettes (150 niveaux chacun)
40. Peinture : 150 labyrinthes (tunnels, colle, rebonds, flèches), aucune boucle possible
41. Mots : 150 niveaux de 1 à 10 grilles, 449 mots avec leur définition
42. Reines et Soleil et lune : 150 niveaux chacun
43. Le fil et Parcelles : 150 niveaux chacun
44. Menteurs et Code secret (points vert, orange, rouge) : 150 niveaux chacun
45. Parking (150 niveaux). Aiguillages : jusqu'à dix trains, trajets plus longs et plus de croisements. Peinture : terrains ouverts avec peu de murs, difficulté rapide
46. Une partie commencée sur un ancien niveau de Peinture ou d'Aiguillages repart proprement
47. Menteurs : phrases sans double sens (on se compte parmi les menteurs, « Impossible que… » remplace « Si… alors… »), réponse unique vérifiée sur le texte affiché
48. Peinture : plus de limite de coups, trois étoiles selon le nombre de coups, message quand il n'est plus possible de tout peindre
49. Une appli restée ouverte pendant une mise à jour se recharge seule : fini le mélange de versions (« NaN:NaN » dans Peinture)
50. Le fil : les numéros reliés, et eux seuls, deviennent blancs
51. Nouveau style : un compagnon par jeu, Cervo la mascotte, décors animés, habitants au bord des chemins. Brochettes : commandes des clients, barbecue animé, aliments avec un visage
52. Brochettes : retour aux niveaux d'avant, sans commandes ; le barbecue et les visages restent
53. Mots : essais illimités, les étoiles dépendent seulement du nombre d'essais
54. Murdoku : nouveau jeu d'enquête, 150 affaires (plan, indices, victime, coupable), nouvelle compagne souris
55. Code secret : 30 niveaux d'apprentissage (marque sous chaque bille, puis points mélangés) et solution expliquée étape par étape
56. Code secret : une partie commencée sur un ancien niveau repart de zéro
57. Jeu des trains retiré, route ouverte au bon niveau, petits bruits (réglage pour les couper), barre de progression totale, jeux triés du plus au moins complété ; Brochettes : un aliment sous cloche ne suit plus les autres et ne compte plus avant d'être découvert
58. Coup de feu : nouveau jeu de cuisine, 150 services dans cinq cuisines (hot-dogs, burgers, friterie, sushis, crêperie) ; mémoire (bulles cachées, habitués) ; Parking et Pièces : plus de traces derrière ce qui glisse ; plus de zoom accidentel en jeu
59. Réglages : temps passé par tous les joueurs ensemble
60. **Coup de feu se joue en glissant** : aliments, sauces et plats se glissent du doigt, chaque machine se démarre en appuyant dessus, on peut se tromper et jeter à la poubelle. Code secret : solution sans phrases. Plus de zoom au double appui.
61. Temps de chaque joueur : appuyer sur « Tous les joueurs ensemble » montre qui a fait quel temps ; chacun écrit son prénom dans Réglages.
62. Coup de feu : la cuisson démarre dès qu'on pose l'aliment ; seules les machines à boissons se lancent en appuyant, à chaque verre.
63. **Coup de feu plus corsé** : aliments à couper, viandes et crêpes à retourner, trois ou quatre boissons par cuisine, commandes à deux plats, services plus longs, et jeter coûte des pièces.
64. Coup de feu : début de nouveau simple, les complications (jeter payant, couper, plusieurs boissons, deux plats, retourner) arrivent une par une à partir du niveau 41.
