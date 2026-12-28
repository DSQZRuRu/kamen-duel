# Kamen Duel · 仮面の決闘

Un jeu de duel au sabre pour Android. Un doigt, quatre nuits, vingt-sept masques.

![Captures du jeu](docs/captures.jpg)

**[Télécharger l'APK](https://github.com/DSQZRuRu/kamen-duel/releases/latest/download/kamen-duel.apk)** (Android 8 ou plus récent)

## Jouer
- **Taper** quand le cercle blanc se referme : parade. Pile au bon moment, c'est une parade parfaite.
- **Glisser** quand le losange rouge apparaît : esquive. Le rouge ne se pare pas.
- **Glisser plusieurs fois** quand l'ennemi est ouvert : trancher.
- Quand sa barre est vide, **suivre la ligne** pour briser son masque.
- **Maintenir** quand le cercle est bleu : garde le doigt appuyé jusqu'au bout.
- Ne **pas** taper quand le cercle est violet : c'est une feinte.
- **Trancher dans le sens de la flèche** quand l'ennemi est ouvert : la faille double les dégâts.
- **Taper** quand un projectile arrive sur le cercle : une parade parfaite le renvoie.
- **Taper au dernier moment** quand le cercle est doré : la fenêtre est courte, mais le contre est puissant (à partir de la nuit 2).
- **Glisser dans le sens de la flèche** orange pour esquiver (dès la fin de la nuit 2).
- **Taper quand le cercle rose** a fini de grandir : il part du centre au lieu de se refermer.
- **Marteler** (six fois, vite) quand le jeu le demande, et pendant un choc des lames.
- **Taper du côté allumé** en turquoise, à gauche ou à droite de l'écran (nuit 4).
- **Attaque signature** : à mi-garde, chaque ennemi en lance une. Survis sans être touché pour la briser.
- **Deuxième forme** : à la moitié de son dernier masque, un boss se transforme et sort des coups jamais vus.
- 怒 : la fureur, à déclencher quand le cercle est plein.
- **Masques** : bats un ennemi avec une note A ou S pour garder son masque. Porte-en un depuis l'accueil : chacun donne un pouvoir pour toute la partie.
- **Haltes** : tous les trois duels (quatre dans la tour), choisis entre te soigner, acheter un don ou passer une épreuve. Trois épreuves se relaient : la pluie de flèches (glisser vers chaque flèche), l'iaï (trancher au signal, sans tomber dans les pièges) et les lanternes (à trancher au doigt, en évitant les boules noires : cinq malédictions différentes, qui accélèrent le temps, cachent l'écran, rétrécissent les lanternes, bloquent le sabre ou volent ton butin ; chacune coûte aussi une vie).

## Modes
**Le Voyage** : 36 duels courts dans quatre régions, chacun avec sa règle (une seule vie, cercles effacés, arme prêtée, temps limité…) et trois étoiles à gagner. 20 étoiles dans une région donnent une tenue.

Histoire en quatre nuits, chacune avec ses propres ennemis, ses lieux et ses scènes animées : les neuf masques, l'atelier où ils ont été fabriqués, le village, puis la montagne. Chaque nuit terminée se rejoue en **Difficile** : moins de vies, ennemis plus rapides, coups des nuits suivantes, et des masques dorés à gagner. Ensuite viennent les cauchemars, qui mélangent tout le monde, dojo pour s'entraîner, missions, épreuves en entraînement avec records (dans Missions), tour sans fin (une malédiction tous les 5 étages, puis tous les 3 après le 15e) et défi du jour (sept ennemis fixés pour la journée, une règle spéciale, une récompense). Les cendres gagnées servent aux armes, aux fureurs, aux styles et à la forge, dont les Arts changent la façon de jouer (renvoyer les flèches, riposter après une parfaite…). Une partie quittée se reprend au duel en cours, et une défaite peut être rejouée une fois contre des cendres. Certains dons fusionnent : la carte l'indique.

## Hors ligne
Tout le jeu marche sans internet, qui ne sert qu'aux mises à jour. L'économie de batterie se trouve dans les Réglages.

## Mises à jour
Chaque modification envoyée sur `main` compile, signe et publie une nouvelle version. Le jeu la détecte au lancement et propose de l'installer depuis l'accueil.

## Code
- `app/src/main/assets` : le jeu (canvas, sans image ni fichier audio) ; les étapes du Voyage sont dans `voyage.js`
- `app/src/main/java` : la fenêtre Android et les mises à jour
- `tools` : un robot qui joue tout seul, pour les captures et la difficulté (`npm i`, puis `node sim.js captures`)
