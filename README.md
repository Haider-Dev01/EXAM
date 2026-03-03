# 🚀 TechCorp Recruitment — Système de Gestion des Offres d'Emploi

**Plateforme complète de recrutement avec authentification, CRUD des offres d'emploi et gestion administrative.**

> **Status**: ✅ Étape 3 (Jobs CRUD) Complètement Implémentée  
> **Tests**: 11/11 PASSING ✅  
> **Production**: Ready to Deploy

---

## 📋 Table des Matières

- [À Propos](#à-propos)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Démarrage Rapide](#démarrage-rapide)
- [Structure du Projet](#structure-du-projet)
- [Features](#features)
- [API Endpoints](#api-endpoints)
- [Technologies](#technologies)
- [Tests](#tests)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)

---

## À Propos

**TechCorp Recruitment** est une plateforme web complète permettant aux entreprises de:
- ✅ Publier des offres d'emploi (CDI, CDD, Stage, Freelance)
- ✅ Gérer les candidatures
- ✅ Scorer et matcher les candidats
- ✅ Gérer les utilisateurs avec authentification

**Étapes Implémentées**:
- ✅ Étape 1: Setup Basique
- ✅ Étape 2: Authentification (Register/Login/JWT)
- ✅ Étape 3: Jobs CRUD (Listing, Détail, Admin Panel)
- ⏳ Étape 4: Applications CRUD (À venir)
- ⏳ Étape 5: Matching & Scoring (À venir)

---

## Prérequis

- **Node.js**: v16.0.0 ou plus (v18+ recommandé)
- **MySQL**: 5.7.x ou plus (8.0 recommandé)
- **npm**: Vient avec Node.js

### Vérifier les Prérequis

```bash
# Node.js
node --version  # Doit afficher v16.0.0 ou plus

# MySQL
mysql --version  # Vérifiez que MySQL est installé

# npm
npm --version  # Vérifiez que npm est disponible


projet/
│
├── 📦 Backend (server/)
│   ├── index.js                          # Express app principale
│   ├── package.json                      # Dépendances
│   ├── .env                              # Variables d'environnement
│   ├── config/
│   │   └── db.js                         # Configuration MySQL
│   ├── modules/
│   │   ├── auth/                         # Authentification
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.middleware.js
│   │   │   └── auth.routes.js
│   │   └── jobs/                         # Gestion des offres
│   │       ├── jobs.controller.js        # Logique métier
│   │       └── jobs.routes.js            # Routes API
│   └── test-jobs.js                      # Suite de tests
│
├── 💻 Frontend (client/)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx                       # App principale + routes
│       ├── main.jsx
│       ├── index.css
│       ├── api/
│       │   └── axios.js                  # Configuration HTTP
│       ├── context/
│       │   └── AuthContext.jsx           # État authentification
│       ├── components/
│       │   ├── Navbar.jsx                # Navigation
│       │   ├── ProtectedRoute.jsx        # Routes protégées
│       │   └── JobCard.jsx               # Composant carte offre
│       └── pages/
│           ├── Login.jsx                 # Page de connexion
│           ├── Register.jsx              # Page d'inscription
│           ├── Jobs.jsx                  # Listing public des offres
│           ├── JobDetail.jsx             # Détail d'une offre
│           └── admin/
│               └── ManageJobs.jsx        # Panel admin CRUD
│
└── 🗄️ Base de Données (MySQL)
    └── techcorp_recruitment/
        ├── users                         # Comptes utilisateurs
        ├── jobs                          # Offres d'emploi
        └── applications                  # Candidatures (Étape 4)


Roadmap
✅ Étape 1-3: Complét
 Setup basique
 Authentification JWT
 Jobs CRUD
⏳ Étape 4: Applications CRUD
 POST /api/applications (soumettre candidature)
 GET /api/applications (lister pour admin)
 PATCH /api/applications/:id/status
 Application form sur JobDetail
 Admin panel pour gérer applications
⏳ Étape 5: Matching & Scoring
 Scoring algoritme
 Matching candidat vs offre
 Ranking résultats
⏳ Étape 6-8: Features Avancées
 Email notifications
 Admin dashboard analytics
 Export data
 Multi-language support



Features
🔐 Authentification (Étape 2 ✅)
 Inscription avec validation email
 Connexion avec JWT
 Tokens JWT 7 jours
 Refresh token
 Logout
 Protected routes
💼 Gestion des Offres (Étape 3 ✅)
Public
 Consulter liste des offres (grid responsif)
 Voir détail d'une offre
 Filtrer par type de contrat
 Recherche offres
Admin
 Créer une offre
 Modifier une offre
 Supprimer une offre
 Voir toutes les offres (admin)
 Module modal pour CRUD
🎨 Interface Utilisateur
 Design responsive (Mobile/Tablet/Desktop)
 Grid layout 3 colonnes (offres)
 Badges couleurs (CDI=bleu, CDD=orange, Stage=violet, Freelance=vert)
 Modal forms pour admin
 Notifications success/error
 Loading states
 Tailwind CSS 3.4
API Endpoints
🔗 Authentification
Register (Public)

POST /api/auth/registerContent-Type: application/json{  "email": "user@example.com",  "password": "password123"}
Réponse (201):


{  "success": true,  "data": { "id": 1, "email": "user@example.com" },  "message": "User registered successfully"}
Login (Public)

POST /api/auth/loginContent-Type: application/json{  "email": "user@example.com",  "password": "password123"}
Réponse (200):


{  "success": true,  "data": { "token": "eyJh..." },  "message": "Login successful"}
💼 Jobs
Lister Offres (Public)

GET /api/jobs
Réponse (200):


{  "success": true,  "data": [    {      "id": 1,      "title": "Senior React Developer",      "description": "We are looking for...",      "requirements": "5+ years React, TypeScript",      "location": "Paris",      "contract_type": "CDI",      "status": "open",      "created_by": 1,      "created_at": "2024-12-15T10:30:00Z"    }  ],  "message": "Jobs retrieved successfully"}
Détail Offre (Public)

GET /api/jobs/:id
Créer Offre (Protected)

POST /api/jobsAuthorization: Bearer TOKENContent-Type: application/json{  "title": "Senior React Developer",  "description": "We are looking for an experienced React developer...",  "requirements": "5+ years React, TypeScript, Tailwind",  "location": "Paris",  "contract_type": "CDI"}
Validations:

title: Min 5 caractères
description: Min 20 caractères
contract_type: CDI, CDD, Stage, ou Freelance
Modifier Offre (Protected)

PUT /api/jobs/:idAuthorization: Bearer TOKENContent-Type: application/json{  "title": "Updated Title",  ...}
Supprimer Offre (Protected)

DELETE /api/jobs/:idAuthorization: Bearer TOKEN
Technologies
Backend
Technologie	Version	Utilisation
Express.js	5.2	Framework web
MySQL2	3.18	Driver MySQL async
JWT	9.0.3	Authentification
bcryptjs	3.0.3	Hash passwords
CORS	2.8.6	Cross-origin requests
dotenv	17.3.1	Variables d'env
Frontend
Technologie	Version	Utilisation
React	18.2	UI library
Vite	5.2	Build tool
React Router	6+	Routing
Axios	1.7.2	HTTP client
Tailwind CSS	3.4	Styling
PostCSS	Latest	CSS processor
Database
Technologie	Utilisation
MySQL	RDBMS
MySQL2/Promise	Async queries
Tests
Exécuter la Suite de Tests

cd servernode test-jobs.js
Résultat Attendu

✅ Test 1: Authentication — Get JWT token✅ Test 2: GET /jobs — List all open jobs (public)✅ Test 3: POST /jobs — Create new job (protected)✅ Test 4: GET /jobs/:id — Get job detail (public)✅ Test 5: POST /jobs — Requires authentication✅ Test 6: PUT /jobs/:id — Update job (protected)✅ Test 7: PUT /jobs/:id — Invalid ID validation✅ Test 8: POST /jobs — Validation checks✅ Test 9: GET /jobs — Returns all open jobs✅ Test 10: DELETE /jobs/:id — Delete job (protected)✅ Test 11: DELETE /jobs/:id — Job not found✅ Passed: 11❌ Failed: 0🎉 ALL TESTS PASSED!
Tester Manuellement

# Vérifier que le backend répondcurl http://localhost:5000/api/health# Lister les offrescurl http://localhost:5000/api/jobs# Détail d'une offrecurl http://localhost:5000/api/jobs/1
URLs d'Accès
Frontend
URL	Description
http://localhost:5173/	Accueil
http://localhost:5173/jobs	Offres d'emploi (public)
http://localhost:5173/jobs/:id	Détail offre (public)
http://localhost:5173/admin/jobs	Gestion admin (protégé)
Backend API
URL	Description
http://localhost:5000/api/health	Health check
http://localhost:5000/api/auth/register	Register
http://localhost:5000/api/auth/login	Login
http://localhost:5000/api/jobs	Lister offres
http://localhost:5000/api/jobs/:id	Détail offre
Database
Service	URL
MySQL	localhost:3306
Database	techcorp_recruitment
Troubleshooting
❌ "Port 5000 is already in use"

# Arrêter tous les processus NodeGet-Process node | Stop-Process -Force# Attendre 3 secondesStart-Sleep -Seconds 3# Relancernpm start
❌ "Cannot connect to database"
Vérifiez que MySQL tourne:

Windows: Services → MySQL80 → Vérifiez "Running"
Mac: brew services list
Linux: sudo systemctl status mysql
Vérifiez les identifiants (.env):


DB_HOST=localhostDB_USER=rootDB_PASSWORD=rootDB_NAME=techcorp_recruitment
Réinitialisez la base de données:


cd servernode init-db.js
❌ "npm: command not found"
Installez Node.js depuis nodejs.org
Redémarrez votre terminal
Vérifiez avec node --version
❌ "L'application ne charge pas"
Attendez 10 secondes (Vite compile)
Pressez F5 pour recharger
Ouvrez DevTools (F12) pour voir les erreurs
Vérifiez que frontend terminal affiche "Local: 5173"
Développement
Mode Développement

# Terminal 1: Backendcd servernpm run dev# Utilise nodemon pour redémarrage auto# Terminal 2: Frontendcd clientnpm run dev# Vite recharge automatiquement (HMR)
Conventions de Code
Backend
MVC pattern: modules/[feature]/{controller, routes, middleware}
Standard response format: { success, data, message }
Async/await avec try/catch
Parameterized queries (prevent SQL injection)
Frontend
Functional components + React hooks
Component organization: pages/ et components/
CSS: Tailwind utility classes
API calls via Axios interceptors
Roadmap
✅ Étape 1-3: Complét
 Setup basique
 Authentification JWT
 Jobs CRUD
⏳ Étape 4: Applications CRUD
 POST /api/applications (soumettre candidature)
 GET /api/applications (lister pour admin)
 PATCH /api/applications/:id/status
 Application form sur JobDetail
 Admin panel pour gérer applications
⏳ Étape 5: Matching & Scoring
 Scoring algoritme
 Matching candidat vs offre
 Ranking résultats
⏳ Étape 6-8: Features Avancées
 Email notifications
 Admin dashboard analytics
 Export data
 Multi-language support
Scripts npm
Backend

npm start        # Lancer le serveurnpm run dev      # Lancer avec nodemon (dev)node test-jobs.js # Exécuter les testsnode init-db.js  # Initialiser la base de données
Frontend

npm run dev      # Lancer Vite dev servernpm run build    # Build pour productionnpm run preview  # Preview de la buildnpm run lint     # Linter le code
