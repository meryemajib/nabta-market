# 🌱 Nabta Market
### Plateforme digitale de produits locaux marocains

**Nabta Market** est une plateforme web et mobile qui met en relation les producteurs agricoles marocains avec les consommateurs. Elle facilite la découverte et l'achat de produits locaux à travers une expérience digitale simple, moderne et accessible.

---

## 🇲🇦 Présentation du projet

Nabta Market a pour objectif de valoriser les produits du terroir marocain et de soutenir les producteurs locaux en leur offrant une meilleure visibilité auprès des consommateurs.

La plateforme permet aux clients de découvrir différents produits, consulter les profils des producteurs et effectuer leurs achats en ligne.

Le projet repose sur une architecture multi-plateforme composée d'une application Web, d'une application mobile et d'un backend centralisé.

## ✨ Fonctionnalités principales

- **Catalogue de produits :** consultation des produits et de leurs catégories.
- **Producteurs locaux :** découverte des producteurs et de leurs profils.
- **Recherche :** recherche et exploration des produits.
- **Panier :** ajout et gestion des articles sélectionnés.
- **Authentification :** création de compte et connexion.
- **Commandes :** processus de validation et suivi des commandes.
- **Contact :** formulaire de communication avec la plateforme.
- **Interface responsive :** expérience adaptée aux différents écrans.

## 🏗️ Architecture technique

| Composant | Technologies |
|---|---|
| Application Web | React, TypeScript |
| Backend | Java, Spring Boot |
| Application Mobile | Flutter, Dart |
| Base de données | MySQL |
| Communication | API REST |

### Structure du projet

```text
nabta-market/
│
├── backend/        # Backend Spring Boot
├── src/            # Application Web React
├── public/         # Ressources publiques
├── maroc_terroir/  # Application mobile Flutter
├── package.json
└── README.md
```

## 🛠️ Installation et configuration

### Prérequis

- Node.js et npm
- Java 17 ou version compatible
- MySQL
- Flutter SDK pour l'application mobile

### 1. Application Web

```bash
npm install
npm run dev
```

### 2. Backend

Configurer la base de données MySQL et les variables d'environnement à partir du fichier d'exemple `application.properties.example`.

Puis exécuter :

```bash
cd backend
./mvnw spring-boot:run
```

Sous Windows :

```powershell
.\mvnw.cmd spring-boot:run
```

### 3. Application Mobile

Ouvrir le dossier `maroc_terroir`, puis exécuter :

```bash
flutter pub get
flutter run
```

## 🎯 Objectifs

- Promouvoir les produits agricoles et artisanaux locaux.
- Soutenir les producteurs marocains.
- Faciliter l'accès aux produits du terroir.
- Encourager la digitalisation du commerce local.

## 👩‍💻 Développement

**Meryem Ajib**  
Développement Web & Mobile

- GitHub : [@meryemajib](https://github.com/meryemajib)
- LinkedIn : [Meryem Ajib](https://www.linkedin.com/in/meryem-ajib-9b7bb22b8/)

---

# 🇬🇧 English Version

## Project Overview

Nabta Market is a web and mobile platform connecting Moroccan farmers and local producers with customers. It aims to promote local products and make them easier to discover and purchase through a modern digital marketplace.

## Key Features

- Product catalog and categories.
- Local producer profiles.
- Product search and discovery.
- Shopping cart.
- User registration and authentication.
- Online ordering.
- Contact form.
- Responsive web experience.

## Technology Stack

- **Web:** React, TypeScript
- **Backend:** Java, Spring Boot
- **Mobile:** Flutter, Dart
- **Database:** MySQL
- **Communication:** REST API

## Project Structure

- `src/` — Web application.
- `backend/` — Spring Boot backend.
- `maroc_terroir/` — Flutter mobile application.
- `public/` — Public assets.

## Installation

Install the web dependencies:

```bash
npm install
npm run dev
```

Run the backend:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Run the mobile application:

```bash
cd maroc_terroir
flutter pub get
flutter run
```

## Developer

**Meryem Ajib**  
Full-Stack Developer | Web & Mobile Development

[GitHub](https://github.com/meryemajib) · [LinkedIn](https://www.linkedin.com/in/meryem-ajib-9b7bb22b8/)

---

*Developed to promote Moroccan local products through digital innovation.*