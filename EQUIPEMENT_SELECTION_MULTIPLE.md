# Fonctionnalité de sélection multiple des équipements

## Description
La table des équipements dispose maintenant d'une fonctionnalité de sélection multiple qui permet d'attribuer une équipe à plusieurs équipements à la fois pour la pose ou la dépose.

## Utilisation

### 1. Sélection des équipements
- **Checkbox principale** : En haut à gauche de la table, permet de sélectionner/désélectionner tous les équipements visibles
- **Checkboxes individuelles** : Une par ligne d'équipement pour sélectionner des équipements spécifiques

### 2. Actions groupées
- Le bouton "Actions groupées (X)" apparaît dans la barre d'outils quand au moins un équipement est sélectionné
- Cliquer sur ce bouton ouvre le panneau d'attribution d'équipe

### 3. Attribution d'équipe
Le panneau d'actions groupées permet de :
- **Choisir le type d'action** : 
  - "Pose" : attribue l'équipe responsable de l'installation
  - "Dépose" : attribue l'équipe responsable du retrait
- **Sélectionner l'équipe** : liste déroulante des équipes disponibles du projet
- **Valider** : applique l'attribution à tous les équipements sélectionnés

### 4. Notifications
- Message de succès lors de l'attribution réussie
- Message d'erreur en cas de problème
- Validation des champs requis

## Comportement
- La sélection est réinitialisée après une action groupée réussie
- Les équipements sont mis à jour individuellement via l'API
- Les changements sont reflétés immédiatement dans la table
- La cache des données est invalidée pour assurer la cohérence

## Interface utilisateur
- Design cohérent avec le reste de l'application
- Utilisation des composants UI existants (Card, Button, Select, Checkbox)
- Responsive et accessible
- Feedback visuel clair pour les états de sélection