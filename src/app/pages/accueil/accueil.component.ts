import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  imports: [CommonModule, RouterLink],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css'
})
export class AccueilComponent {
  nom = 'Sarra Nefzi';
  titre = 'Étudiante en 3ème année DSI';

  description = "Passionnée par le développement informatique, je suis à la recherche d'un stage de fin d'études (PFE) afin de mettre en pratique mes compétences Full Stack, relever de nouveaux défis techniques et enrichir mon expérience professionnelle au sein d'une équipe dynamique.";

  competences = [
    'Angular','Node.js', 'API RESTful',
    'Spring Boot', 'Java',
    'Flutter','Kotlin', 'MySQL',
    'Git/GitHub', 'UML'
  ];
  projets = [
  {
    id: 'elk',
    numero: '01',
    nom: 'Analyse de logs avec ELK',
    description: 'Analyse et visualisation des fichiers Logs avec la stack ELK.',
    categorie: 'Big Data',
    image: '/images/Dashbord.png',
    technologies: ['Elasticsearch', 'Logstash', 'Kibana', 'Docker']
  },
  {
    id: 'quizzpro',
    numero: '02',
    nom: 'QuizzPro',
    description: 'Plateforme Web et Mobile de gestion et de suivi des quiz.',
    categorie: 'Web & Mobile',
    image: '/images/quizpro.png',
    technologies: ['Angular', 'Spring Boot', 'Flutter', 'MySQL']
  },
  {
    id: 'intelli-event',
    numero: '03',
    nom: 'Intelli-Event',
    description: 'Application web de gestion et de réservation des événements culturels.',
    categorie: 'Development Web',
    image: '/images/IntelliEventAcc.png',
    technologies: ['Angular', 'Node.js', 'MySQL', 'JWT']
  },
  {
    id: 'idPor',
    numero: '04',
    nom: 'Portail Intranet - TRANSTU',
    description: 'Application intranet de gestion des applications et de leurs documents.',
    categorie: 'Development Web',
    image: '/images/TranstuIntrenetAcc.png',
    technologies: ['Angular', 'Node.js', 'Sequelize', 'JWT']
  }
];

  formations = [
    {
      diplome: "Licence en Développement des Systèmes d'Information",
      etablissement: 'ISET Béja',
      periode: '2024 - 2027'
    }
  ];

  email = 'saranefzi18@gmail.com';

  github = 'https://github.com/saranefzi18-crypto';

  linkedin = 'https://www.linkedin.com/in/sarra-nefzi-a532ba365/';
}
