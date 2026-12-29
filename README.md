# Portfolio – Sarra NEFZI

Portfolio web personnel présentant mon parcours, mes compétences et mes projets de développement logiciel.

🌐 **Démo en ligne :** [Voir nom portfolio](https://saranefzi18-crypto.github.io/My_Portfolio/)

![Aperçu du portfolio](screenshots/acceuil.png)

## Fonctionnalités

- Page d'accueil avec présentation et bouton de téléchargement du CV
- Sections : à propos, compétences (avec logos), projets, services, formation et contact
- Page de détail pour chaque projet grâce au routage Angular
- Design responsive (ordinateur, tablette, mobile)
- Déploiement sur GitHub Pages

## Technologies utilisées

Angular · TypeScript · HTML5 · CSS3 · Angular Router · Git · GitHub · GitHub Pages

## Lancer le projet en local

**Prérequis :** [Node.js](https://nodejs.org/) et Angular CLI (`npm install -g @angular/cli`).

```bash
# Cloner le dépôt
git clone https://github.com/saranefzi18-crypto/My_Portfolio.git
cd My_Portfolio

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start
```

Ouvrir ensuite `http://localhost:4200/` dans le navigateur.

## Déploiement sur GitHub Pages

```bash
ng deploy --base-href=/My_Portfolio/
```

## Structure du projet

```
src/app/        → composants Angular (accueil, détail des projets)
public/images/  → images et captures d'écran des projets
public/         → CV téléchargeable (Sarra_Nefzi_CV.pdf)
```
