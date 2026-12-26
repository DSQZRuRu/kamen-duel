# Kamen Duel · 仮面の決闘

Un jeu de duel au sabre pour Android. Un doigt, neuf masques.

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
- **Marteler l'écran** pendant un choc des lames.
- 怒 : la fureur, à déclencher quand le cercle est plein.

## Modes
Histoire (des nuits de plus en plus dures, avec des scènes animées), dojo pour s'entraîner, missions, tour sans fin (une malédiction tous les 5 étages) et défi du jour. Les cendres gagnées servent aux armes, aux fureurs, à la forge et aux styles. Une partie quittée se reprend au duel en cours.

## Mises à jour
Chaque modification envoyée sur `main` compile, signe et publie une nouvelle version. Le jeu la détecte au lancement et propose de l'installer depuis l'accueil.

## Code
- `app/src/main/assets` : le jeu (canvas, sans image ni fichier audio)
- `app/src/main/java` : la fenêtre Android et les mises à jour
- `tools` : un robot qui joue tout seul, pour les captures et la difficulté (`npm i`, puis `node sim.js captures`)

Certains dons fusionnent : la carte indique laquelle quand c'est possible.
