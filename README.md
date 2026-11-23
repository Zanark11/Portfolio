# Portfolio personnel — Bryan Foka

## Présentation

Bienvenue sur mon portfolio personnel !

Je suis Bryan Foka, étudiant en première année de Bachelor Informatique à Ynov Campus Bordeaux.

Ce projet a pour objectif de présenter mon parcours, mes compétences, mes projets informatiques et de mettre en pratique mes connaissances en développement web.

Le portfolio possède une identité visuelle inspirée des interfaces de jeux vidéo, notamment Naruto Storm 4, avec un système de progression gamifié.

## Technologies utilisées

- **Go** : serveur web et traitement du formulaire de contact.
- **HTML5** : structure des pages.
- **CSS3** : mise en forme, animations et responsive design.
- **JavaScript** : interactions et fonctionnalités dynamiques.
- **Git et GitHub** : gestion du code source et versionnement.

## Fonctionnalités

- Présentation personnelle.
- Section compétences.
- Présentation des projets informatiques.
- CV gamifié inspiré de Naruto Storm 4.
- Système de progression avec XP, niveaux et rangs ninja.
- Badges de réussite.
- Carrousel et filtres de projets.
- Mode sombre et mode clair.
- Animations au défilement.
- Compteur de visites avec localStorage.
- Formulaire de contact avec validation JavaScript et traitement Go.
- Protection anti-spam.
- Interface responsive pour ordinateurs, tablettes et smartphones.

## Architecture du projet

```text

Portfolio/
├── docs/
│   ├── prompts.txt
│   └── messages.txt (local, ignoré par Git)
├── static/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── sasuke-adulte.png
│   └── js/
│       └── script.js
├── templates/
│   └── index.html
├── .gitignore
├── go.mod
├── main.go
├── README.md
└── Prompts Portfolio.pages

```

*Remarque : `docs/messages.txt` est un fichier local ignoré par Git et n'est pas destiné à être publié sur GitHub.*

## Installation et lancement

### Prérequis

- Go installé sur votre ordinateur.
- Git installé.

### Récupérer le projet

```bash
git clone https://github.com/Zanark11/Portfolio.git
cd Portfolio
```

Remplacez `URL_DU_DEPOT` par l'adresse de votre dépôt GitHub.

### Lancer le serveur

```bash
go run .
```

Le portfolio est ensuite accessible à l'adresse :

http://localhost:8080

## Documentation des prompts IA

Le fichier `docs/prompts.txt` contient les prompts utilisés pour concevoir et développer ce portfolio avec l'intelligence artificielle.

Cette documentation permet de retracer les différentes étapes de création du projet.

## Auteur

**Bryan Foka**

Étudiant en première année de Bachelor Informatique à Ynov Campus Bordeaux.

Projet personnel réalisé dans le cadre d'un défi de développement sur trois jours.