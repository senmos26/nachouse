# NacHouse

Plateforme de recherche et de gestion des biens immobiliers.

## Stack
- **Back-end** : Laravel (PHP), Vite, Tailwind CSS
- **Base de données** : MySQL (export SQL fourni : `back-end/nachouse_last.sql`)

## Installation (back-end)

```bash
cd back-end
composer install
npm install
cp .env.example .env
php artisan key:generate
# Configurer la base de données dans .env, puis importer nachouse_last.sql
php artisan serve
npm run dev
```

## Structure
- `back-end/` : application Laravel (routes, contrôleurs, vues, configuration)

## Statut
Projet réalisé dans le cadre de mon apprentissage du développement web full stack.
