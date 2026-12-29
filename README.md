# IMPELAB Academy

Full-stack web platform for managing **training programs, internships, job offers, and candidate applications**, developed during an internship at **IMPELAB (IMPERIUM HOLDING)** in Marrakech (June – August 2025).

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Sanctum](https://img.shields.io/badge/Auth-Laravel_Sanctum-FF2D20?style=flat-square)

## Key Features

- **Training Management**: Catalog of training programs (`Formation`) and enrollments (`InscriptionFormation`).
- **Internships &amp; Jobs**: Posting and tracking of internships (`Stage`) and job offers (`OffreEmploi`).
- **Applications Workflow**: Dedicated candidate flows for internship (`CandidatureStage`) and job applications (`CandidatureEmploi`).
- **Authentication &amp; RBAC**: Secure token-based authentication using **Laravel Sanctum**, with role separation between **Administrator** and **Candidate**.
- **REST API Architecture**: Decoupled Laravel backend consumed by a React frontend, backed by a modeled **MySQL** database.

## Repository Structure

```text
IMPELAB-ACADEMY/
├── Impelabbackend/
│   └── impelab-backend/    # Laravel REST API (Sanctum, Models, Controllers, Routes)
├── Impelabfrontend/
│   └── frondend-impelab/   # React client application
└── impelab-academy (2).sql # Database schema / export
```

## Core Domain Models

- `User` &amp; `Administrateur`
- `Formation` &amp; `InscriptionFormation`
- `Stage` &amp; `CandidatureStage`
- `OffreEmploi` &amp; `CandidatureEmploi`

## Getting Started

### Backend (Laravel API)

```bash
cd Impelabbackend/impelab-backend
composer install
cp .env.example .env
php artisan key:generate
# Configure MySQL connection in .env, then migrate or import the SQL schema
php artisan migrate
php artisan serve
```

### Frontend (React)

```bash
cd Impelabfrontend/frondend-impelab
npm install
npm start
```

## Author

**Radouane Bouradouan** — [GitHub](https://github.com/Radouane04) · [LinkedIn](https://www.linkedin.com/in/Radouane-Bouradouan)
