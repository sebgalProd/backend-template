# backend-template

NestJS TypeScript boilerplate for personal backend projects.

## Stack

- **NestJS** + TypeScript strict
- **Vitest** (tests unitaires)
- **ESLint** + **Prettier** (zéro conflit)
- **Husky** + **lint-staged** (pre-commit)
- **Commitlint** (conventional commits)
- **Zod** (validation env + entrées)
- **Helmet** + **Throttler** (sécurité)
- **Docker** multi-stage
- **GitHub Actions** (CI + déploiement VPS)

## Prérequis

- Node 22 (`nvm use`)
- npm 10+
- Docker (optionnel)

## Installation

```bash
cp .env.example .env
# Remplir les variables dans .env

npm install
npm run start:dev
```

## Scripts

| Commande               | Description                        |
| ---------------------- | ---------------------------------- |
| `npm run start:dev`    | Démarrer en mode watch             |
| `npm run build`        | Compiler pour la production        |
| `npm run start:prod`   | Démarrer le build de production    |
| `npm test`             | Lancer les tests une fois          |
| `npm run test:watch`   | Tests en mode watch                |
| `npm run test:coverage`| Tests + rapport de couverture      |
| `npm run lint`         | Linter + autofix                   |
| `npm run format`       | Formater avec Prettier             |

## Docker

```bash
# Développement local
docker compose up

# Build production
docker build -t backend-template .
docker run -p 3000:3000 --env-file .env backend-template
```

## Tests

```bash
npm test
npm run test:coverage
```

Les tests utilisent **Vitest** en remplacement de Jest (plus rapide, compatible ESM).

## Workflow Git

```
main          ← production (déploiement automatique)
  └─ dev      ← intégration (CI sur chaque push)
       └─ feature/nom-de-la-feature   ← développement
```

1. Créer une branche depuis `dev` : `git checkout -b feature/ma-feature`
2. Commiter en respectant les [Conventional Commits](https://www.conventionalcommits.org/) : `feat:`, `fix:`, `chore:`, `docs:`, etc.
3. Ouvrir une PR vers `dev`
4. Merger `dev` → `main` pour déclencher le déploiement

## Variables d'environnement

| Variable          | Description                              | Défaut        |
| ----------------- | ---------------------------------------- | ------------- |
| `NODE_ENV`        | Environnement (`development/production`) | `development` |
| `PORT`            | Port d'écoute                            | `3000`        |
| `API_BEARER_TOKEN`| Token Bearer pour l'auth API (optionnel) | —             |

## Endpoints

| Route     | Auth | Description               |
| --------- | ---- | ------------------------- |
| `GET /health` | Non  | Vérification que l'app tourne |
| `GET /api/example` | Oui  | Exemple de route protégée |

## Déploiement

Le déploiement est automatique via GitHub Actions au push sur `main`.

Configurer les secrets GitHub suivants :

| Secret           | Description                        |
| ---------------- | ---------------------------------- |
| `VPS_HOST`       | Adresse IP ou domaine du VPS       |
| `VPS_USER`       | Utilisateur SSH                    |
| `VPS_SSH_KEY`    | Clé privée SSH (RSA/ED25519)       |
| `VPS_PORT`       | Port SSH (défaut : 22)             |
| `VPS_APP_PATH`   | Chemin du projet sur le VPS        |

## Sécurité

Voir [SECURITY.md](./SECURITY.md) pour signaler une vulnérabilité.

⚠️ Ne jamais logger des variables sensibles (`API_BEARER_TOKEN`, secrets, mots de passe).
