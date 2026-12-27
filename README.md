# Portfolio – Sarra NEFZI

Portfolio web personnel présentant mon parcours, mes compétences et mes projets de développement logiciel.

🌐 **Démo en ligne :** https://saranefzi18-crypto.github.io/My_Portfolio/

![Aperçu du portfolio](screenshots/accueil.png)

## À propos

Étudiante en 3ᵉ année de Licence Appliquée en Développement des Systèmes Informatiques à l'ISET de Béja, je recherche un **stage de fin d'études (PFE) à partir du 25 janvier 2027** en développement web et mobile, IA ou data. Ce portfolio a été conçu et déployé de A à Z avec Angular.

## Fonctionnalités

- Page d'accueil avec présentation et bouton de téléchargement du CV
- Sections : à propos, compétences (avec logos), projets, services, formation et contact
- Page de détail pour chaque projet grâce au routage Angular
- Design responsive (ordinateur, tablette, mobile)
- Déploiement sur GitHub Pages

## Projets présentés

| Projet | Description | Technologies |
|---|---|---|
| **Analyse de logs avec ELK** | Collecte, filtrage et visualisation de logs | Elasticsearch, Logstash, Kibana, Docker |
| **QuizzPro** | Plateforme web et mobile de formation et d'évaluation des équipes commerciales | Spring Boot, Angular, Flutter |
| **Intelli-Event** | Gestion et réservation d'événements culturels | Node.js, Express, Angular, MySQL, JWT |
| **Portail Intranet – TRANSTU** | Gestion des applications et de leurs documents | Angular, Node.js, Sequelize, JWT |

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
ng serve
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

## Contact

- 📧 saranefzi18@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/sarra-nefzi-a532ba365/)