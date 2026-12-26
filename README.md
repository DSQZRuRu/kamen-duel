# Kamen Duel · 仮面の決闘

Un jeu de duel au sabre pour Android. Un doigt, six masques.

![Captures du jeu](docs/captures.jpg)

**[Télécharger l'APK](https://github.com/DSQZRuRu/kamen-duel/releases/latest/download/kamen-duel.apk)** (Android 8 ou plus récent)

## Jouer
- **Taper** quand le cercle blanc se referme : parade. Pile au bon moment, c'est une parade parfaite.
- **Glisser** quand le losange rouge apparaît : esquive. Le rouge ne se pare pas.
- **Glisser plusieurs fois** quand l'ennemi est ouvert : trancher.
- Quand sa barre est vide, **suivre la ligne** pour briser son masque.
- 怒 : la fureur, à déclencher quand le cercle est plein.

## Mises à jour
Chaque modification envoyée sur `main` compile, signe et publie une nouvelle version. Le jeu la détecte au lancement et propose de l'installer depuis l'accueil.

## Code
- `app/src/main/assets` : le jeu (canvas, sans image ni fichier audio)
- `app/src/main/java` : la fenêtre Android et les mises à jour
- `tools` : un robot qui joue tout seul, pour les captures et la difficulté (`npm i`, puis `node sim.js captures`)
