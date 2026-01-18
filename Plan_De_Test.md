# Plan de test

Ce document est le plan général et précis de la stratégie décidé de la solution web : routage dynamique, rendu d'éléments créés dynamiquement (listes, cartes, marqueurs), chargements asynchrones, interactions utilisateur (dessin, modification d'entités).

## 1. Portée
- Composants front-end dynamiques : routes définies dans `src/routes` (segments `$param`), composants `src/components/*`, en particulier `src/components/map/*`, `projects`, `team`, `user` et `ListViewer`.
- Exclusions : tests back-end et performance/charge.

## 2. Objectifs
- Vérifier que les routes dynamiques rendent les bons composants et passent correctement les paramètres (`$projectId`, `$itemId`, etc.).
- Valider le rendu dynamique : listes, cartes, marqueurs et formulaires pré-remplis selon le `param` ou la réponse API.
- Tester les flux utilisateur interactifs : création, édition et suppression d'éléments.

## 3. Approche et niveaux de test
- Tests unitaires (Vitest + Testing Library React) : isolation des composants, assertions DOM sur rendu dynamique.
- Tests d'intégration front (Vitest + Testing Library + MSW) : simuler API via `msw` (mock service worker) pour tester chargement de données et interactions réseau sans serveur réel.

## 3.1 Stratégie de mocking
- Utiliser `msw` pour intercepter les requêtes HTTP du front pendant les tests unitaires et d'intégration, et pour simuler erreurs/latences.
- Mocker les bibliothèques de cartographie (Leaflet / leaflet-easyprint) : remplacer l'implémentation lourde par un stub minimal, afin de tester le rendu DOM et callbacks sans charger la vraie carte.
- Mocker les modules utilitaires non pertinents (`src/lib/auth-client.ts`, etc.) et isoler le code métier.

## 4. Organisation des tests et fichiers 
- `tests/unit/components/*.test.tsx` — tests unitaires des composants UI.
- Helpers : `tests/setupTests.ts` (DOM, msw setup), `tests/mocks/mapStub.ts` (stub Leaflet), `tests/fixtures/*.json`.

## 5. Environnements / ressources
- Outils : `vitest`, `@testing-library/react`, `msw`.

## 5. Scripts
- Lancer les tests

```powershell
npm run coverage
```
