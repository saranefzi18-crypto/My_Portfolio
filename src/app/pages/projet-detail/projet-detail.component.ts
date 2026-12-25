import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-projet-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './projet-detail.component.html',
  styleUrl: './projet-detail.component.css'
})
export class ProjetDetailComponent {
  projet: any;

  projets = [
    {
      id: 'elk',
      nom: 'Analyse de fichiers Logs avec la stack ELK',
      categorie: 'Big Data',

      context: "Collecter, analyser et visualiser les logs d'une application avec Elasticsearch, Logstash et Kibana, pour détecter les erreurs plus rapidement.",
      description: "Ce mini-projet consiste à mettre en place une solution d'analyse et de visualisation des fichiers Logs d'une application informatique en utilisant la stack ELK (Elasticsearch, Logstash et Kibana). L'objectif est de collecter, traiter, structurer et analyser les journaux afin de faciliter la surveillance des applications et la détection des erreurs.",

      probleme: "Les systèmes informatiques génèrent quotidiennement de nombreux fichiers Logs. Ces fichiers contiennent des informations importantes, mais leur analyse manuelle peut être difficile et prendre beaucoup de temps.",

      solution: "Mise en place d'une solution basée sur la stack ELK permettant de collecter, traiter, centraliser et visualiser les fichiers Logs.",

      objectifs: [
        "Centraliser les fichiers Logs dans Elasticsearch.",
        "Traiter et structurer les données avec Logstash.",
        "Détecter les erreurs de niveau ERROR.",
        "Extraire les requêtes SQL présentes dans les Logs.",
        "Visualiser les données à travers des tableaux de bord Kibana."
      ],

      fonctionnalites: [
        "Collecte des fichiers Logs.",
        "Extraction des informations importantes.",
        "Détection et affichage des erreurs.",
        "Extraction des requêtes SQL.",
        "Création de visualisations et de statistiques.",
        "Création d'un Dashboard Kibana."
      ],

      technologies: [
        'Elasticsearch',
        'Logstash',
        'Kibana',
        'Docker'
      ],

      travail: [
        "Installation et configuration de la stack ELK.",
        "Configuration de Elasticsearch.",
        "Création d'un pipeline Logstash avec Input, Filter et Output.",
        "Traitement et structuration des fichiers Logs.",
        "Indexation des données dans Elasticsearch.",
        "Création des visualisations et du Dashboard Kibana."
      ]
    },

    {
      id: 'quizzpro',
      nom: 'QuizzPro',
      categorie: 'Développement Web et Mobile',

      context: "Former et évaluer les équipes commerciales avec des quiz interactifs, sur web et mobile.",
      description: "QuizzPro est une plateforme Web et Mobile destinée à la formation et à l'évaluation des équipes commerciales d'une entreprise. Elle permet aux responsables de créer et d'attribuer des quiz sur différents thèmes(les produits, les services, les techniques de vente, la relation client,...).Les commerciaux peuvent répondre aux quiz, consulter leurs résultats et suivre leur progression.",

      probleme: "Le suivi des connaissances et des résultats des équipes commerciales peut être difficile lorsqu'il est réalisé manuellement. Les responsables ont besoin d'un outil permettant de centraliser les quiz et de suivre la progression des commerciaux.",

      solution: "Développement d'une plateforme Web et Mobile centralisée permettant de créer, gérer et attribuer des quiz, tout en assurant le suivi des résultats et de la progression des commerciaux.",

      objectifs: [
        "Faciliter la création et la gestion des quiz.",
        "Évaluer les connaissances des commerciaux.",
        "Suivre la progression individuelle et collective.",
        "Identifier les compétences nécessitant une amélioration.",
        "Centraliser les résultats et les ressources pédagogiques."
      ],

      fonctionnalites: [
        "Authentification et gestion des profils.",
        "Création et gestion des quiz.",
        "Ajout de questions et de réponses.",
        "Attribution des quiz aux commerciaux.",
        "Participation aux quiz avec une durée autorisée.",
        "Consultation des résultats et des corrections.",
        "Suivi de la progression par thème.",
        "Gestion des utilisateurs et des rôles.",
        "Consultation des statistiques."
      ],

      technologies: [
        'Angular',
        'Spring Boot',
        'Java',
        'MySQL',
        'Flutter',
        'Android Kotlin',
        'API REST'
      ],

      travail: [
        "Participation à la conception de la plateforme.",
        "Développement des interfaces utilisateur.",
        "Création et intégration des API REST.",
        "Gestion des données avec MySQL.",
        "Développement des fonctionnalités de gestion des quiz.",
        "Participation au développement des interfaces mobiles."
      ]
    },

    {
      id: 'intelli-event',
      nom: 'Intelli-Event',
      categorie: 'Développement Web',

      context: "Découvrir, gérer et réserver des événements culturels sur une seule plateforme web.",
      description: "Intelli-Event est une plateforme web dédiée à la gestion et à la réservation des événements culturels. Elle permet de centraliser les événements dans une seule application et de faciliter les interactions entre les organisateurs, les participants et l'administrateur.",

      probleme: "La gestion des événements culturels, des réservations et des participants peut être dispersée et difficile à suivre. Les organisateurs ont besoin d'un espace centralisé pour gérer leurs événements.",

      solution: "Développement d'une plateforme web qui facilite la création, la gestion et la réservation des événements culturels, tout en assurant le suivi des participants.",

      objectifs: [
        "Centraliser la gestion des événements culturels.",
        "Faciliter la recherche des événements.",
        "Simplifier les réservations en ligne.",
        "Améliorer la communication entre organisateurs et participants.",
        "Assurer le suivi des réservations et des statistiques."
      ],

      fonctionnalites: [
        "Inscription et authentification des utilisateurs.",
        "Gestion des profils.",
        "Création, modification et suppression des événements.",
        "Recherche des événements avec des filtres.",
        "Réservation des billets en ligne.",
        "Gestion des réservations.",
        "Validation ou rejet des événements par l'administrateur.",
        "Gestion des comptes utilisateurs.",
        "Commentaires et évaluations des événements.",
        "Consultation des statistiques."
      ],

      technologies: [
        'Angular',
        'Node.js',
        'Express.js',
        'MySQL',
        'JWT'
      ],

      travail: [
        "Conception et développement des interfaces Angular.",
        "Développement des fonctionnalités de gestion des événements.",
        "Création et intégration des API Backend.",
        "Connexion avec la base de données MySQL.",
        "Mise en place de l'authentification avec JWT.",
        "Développement des fonctionnalités de réservation."
      ]
    },

    {
      id: 'idPor',
      nom: 'Portail Intranet - TRANSTU',

      context : "Un portail intranet qui centralise la gestion des applications internes de la TRANSTU et de leurs documents, développé lors d'un stage de perfectionnement.",
      categorie: 'Développement Web',

      description: "Ce projet a été réalisé dans le cadre d'un stage de perfectionnement au sein de la TRANSTU. Il consiste à développer une application Web intranet permettant de centraliser la gestion des applications internes et de leurs documents.",

      probleme: "La gestion des applications internes et de leurs documents nécessite une solution centralisée facilitant leur organisation et leur consultation.",

      solution: "Développement d'un portail intranet permettant de gérer les applications et leurs documents à travers une interface Web centralisée.",

      objectifs: [
        "Centraliser la gestion des applications internes.",
        "Faciliter la gestion des documents associés aux applications.",
        "Organiser les informations dans une base de données.",
        "Sécuriser l'accès à l'application."
      ],

      fonctionnalites: [
        "Gestion des applications.",
        "Gestion des documents associés.",
        "Consultation des informations des applications.",
        "Authentification et sécurisation des accès."
      ],

      technologies: [
        'Angular',
        'Node.js',
        'MySQL',
        'Sequelize',
        'JWT',
        'API REST', 
        'Postman'
      ],

      travail: [
        "Modélisation UML de l'application.",
        "Conception et gestion de la base de données avec Sequelize.",
        "Développement de l'interface utilisateur avec Angular.",
        "Développement d'une API REST avec Node.js.",
        "Sécurisation de l'API avec JWT."
      ]
    }
  ];


  constructor(private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');

    this.projet = this.projets.find(p => p.id === id);
  }

}
