# Timeline Feature

## 📋 Vue d'ensemble

La Timeline est une fonctionnalité permettant de visualiser chronologiquement les actions de mise en place et de retrait des équipements de sécurité pour un événement. Elle offre une navigation interactive avec un mode lecture automatique.

### Fonctionnalités principales

- ✅ Visualisation chronologique des actions sur une barre temporelle
- ✅ Navigation manuelle (Prev/Next) entre les actions
- ✅ Mode Play automatique (2 actions par seconde)
- ✅ Points colorés selon le type d'action (🟢 mise en place, 🔴 retrait, 🟡 mixte)
- ✅ Tooltips informatifs au survol des points
- ✅ Groupement automatique des actions simultanées
- ✅ Affichage de la date/heure actuelle
- ✅ Callback pour synchroniser avec une carte ou autre composant

---

## 🗂️ Structure des fichiers

```
src/
├── timeline/
│   ├── timelineData.ts          # Types TypeScript et données mock
│   ├── timelineUtils.ts         # Fonctions utilitaires
│   ├── TimelineBar.tsx          # Composant barre visuelle
│   └── TimelineController.tsx   # Composant principal (logique)
```

### 1. **timelineData.ts**

**Rôle :** Définit les types TypeScript et fournit des données mock pour le développement.

**Types définis :**

- `Equipment` : Représente un équipement de sécurité
- `TimelineAction` : Une action individuelle (mise en place ou retrait)
- `TimelineStep` : Un instant dans le temps avec plusieurs actions groupées

**Données mock :**

- `mockEquipments` : 5 équipements de test avec des actions simultanées pour tester tous les cas

**⚠️ À modifier lors de l'intégration API :**

- Les types doivent être synchronisés avec les vrais types du backend
- Supprimer ou commenter `mockEquipments` une fois l'API connectée

---

### 2. **timelineUtils.ts**

**Rôle :** Contient toutes les fonctions utilitaires pour la Timeline.

**Fonctions principales :**

#### `generateTimelineSteps(equipments: Equipment[]): TimelineStep[]`

Transforme une liste d'équipements en steps chronologiques groupés.

**Logique :**

1. Extrait toutes les actions (mise en place + retrait) de chaque équipement
2. Trie les actions par ordre chronologique
3. Groupe les actions ayant le même datetime
4. Retourne un tableau de TimelineStep triés

**Exemple :**

```typescript
const steps = generateTimelineSteps(equipments);
// Résultat : [
//   { datetime: "2025-10-10T08:00:00", actions: [action1] },
//   { datetime: "2025-10-10T09:30:00", actions: [action2, action3] }, // Simultanées
//   ...
// ]
```

#### `getActiveEquipments(currentDatetime: string, allEquipments: Equipment[]): Equipment[]`

Calcule quels équipements sont actifs à un instant T donné.

**Logique :** Un équipement est actif si `mise_en_place <= T <= retrait`

**Utilisation :** Pour synchroniser la carte avec la timeline

#### `getStepColor(actions: TimelineAction[]): 'green' | 'red' | 'orange'`

Détermine la couleur d'un point sur la timeline.

**Logique :**

- 🟢 Vert : Que des mises en place
- 🔴 Rouge : Que des retraits
- 🟡 Orange : Mix (mise en place ET retrait)

#### `formatDateTime(isoString: string): string`

Formate une date ISO en format lisible : `"10/10/2025 - 08:00"`

#### `formatDateTimeShort(isoString: string): string`

Format court pour les extrémités : `"10/10 08:00"`

**⚠️ À modifier lors de l'intégration API :**

- Les fonctions de formatage peuvent être adaptées selon les préférences locales (FR, US, etc.)
- `generateTimelineSteps` peut nécessiter des filtres supplémentaires (ex: par événement)

---

### 3. **TimelineBar.tsx**

**Rôle :** Composant visuel de la barre de timeline avec les points d'action.

**Props :**

```typescript
interface TimelineBarProps {
  steps: TimelineStep[]; // Les steps à afficher
  currentIndex: number; // Index du step actuel
  onStepClick?: (index: number) => void; // Callback quand on clique sur un point
  disabled?: boolean; // Désactive l'interactivité (pendant Play)
}
```

**Éléments visuels :**

- Ligne horizontale de base
- Points colorés pour chaque step
- Badge numérique si plusieurs actions simultanées
- Curseur bleu animé pour la position actuelle
- Tooltips au survol (points + curseur)
- Dates de début/fin
- Légende des couleurs

**Calculs de position :**

```typescript
const position = (index / (steps.length - 1)) * 100; // Pourcentage
```

---

### 4. **TimelineController.tsx**

**Rôle :** Composant principal qui orchestre toute la logique de la Timeline.

**Props :**

```typescript
interface TimelineControllerProps {
  equipments?: Equipment[]; // Liste des équipements (optionnel, utilise mockEquipments par défaut)
  onActiveEquipmentsChange?: (activeEquipments: Equipment[]) => void; // Callback pour notifier les équipements actifs
}
```

**État interne :**

```typescript
const [timelineSteps, setTimelineSteps] = useState<TimelineStep[]>([]);
const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
const [isPlaying, setIsPlaying] = useState<boolean>(false);
```

**Logique clé :**

#### Génération des steps

```typescript
useEffect(() => {
  const steps = generateTimelineSteps(equipments);
  setTimelineSteps(steps);
  setCurrentStepIndex(0); // Reset au début
}, [equipments]);
```

#### Mode Play automatique

```typescript
useEffect(() => {
  let interval;
  if (isPlaying && timelineSteps.length > 0) {
    interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= timelineSteps.length - 1) {
          setIsPlaying(false); // Arrêt automatique à la fin
          return prev;
        }
        return prev + 1;
      });
    }, 500); // 2 actions par seconde
  }
  return () => clearInterval(interval);
}, [isPlaying, timelineSteps.length]);
```

#### Notification des équipements actifs

```typescript
useEffect(() => {
  if (timelineSteps.length > 0 && timelineSteps[currentStepIndex]) {
    const currentDatetime = timelineSteps[currentStepIndex].datetime;
    const activeEquipments = getActiveEquipments(currentDatetime, equipments);

    if (onActiveEquipmentsChange) {
      onActiveEquipmentsChange(activeEquipments);
    }
  }
}, [currentStepIndex, timelineSteps, equipments]);
```

**Handlers :**

- `handlePrev()` : Va à l'action précédente
- `handleNext()` : Va à l'action suivante
- `handleTogglePlay()` : Active/désactive le mode Play

**⚠️ À modifier lors de l'intégration API :**

- Remplacer `mockEquipments` par les données du backend
- Ajouter gestion des erreurs/loading states
- Implémenter la synchronisation bidirectionnelle (si modification d'un équipement pendant la visualisation)

---

## 🔌 Intégration dans l'application

### Utilisation basique

```tsx
import { TimelineController } from "./timeline/TimelineController";

function EventPage() {
  return (
    <div className="w-full h-1/4 bg-gray-200">
      <TimelineController />
    </div>
  );
}
```

### Utilisation avec synchronisation carte

```tsx
import { TimelineController } from "./timeline/TimelineController";
import { Map } from "./map/Map";
import { useState } from "react";

function EventPage() {
  const [activeEquipments, setActiveEquipments] = useState([]);

  return (
    <div className="flex h-full">
      {/* Carte */}
      <div className="w-3/4 h-full">
        <Map equipments={activeEquipments} />
      </div>

      {/* Timeline */}
      <div className="w-1/4 h-full">
        <TimelineController onActiveEquipmentsChange={setActiveEquipments} />
      </div>
    </div>
  );
}
```

### Utilisation avec données du backend

```tsx
import { TimelineController } from "./timeline/TimelineController";
import { useEquipments } from "./hooks/useEquipments"; // Votre hook API

function EventPage({ eventId }) {
  const { equipments, isLoading } = useEquipments(eventId);

  if (isLoading) return <div>Chargement...</div>;

  return (
    <TimelineController
      equipments={equipments}
      onActiveEquipmentsChange={(active) => {
        console.log("Équipements actifs:", active);
        // Mettre à jour votre carte ici
      }}
    />
  );
}
```

---

## IDÉES Connexion à l'API

### Étape 1 : Adapter les types

**Dans `timelineData.ts` :**

```typescript
// Remplacer les types simplifiés par vos vrais types
import { Equipment as APIEquipment } from "@/types/api";

// OU créer un adaptateur si les structures diffèrent
export function adaptEquipmentFromAPI(apiEquipment: APIEquipment): Equipment {
  return {
    id: apiEquipment.id,
    type: apiEquipment.equipment_type,
    nombre: apiEquipment.quantity,
    mise_en_place: apiEquipment.installation_datetime,
    retrait: apiEquipment.removal_datetime,
    nom: apiEquipment.location_name,
  };
}
```

### Étape 2 : Créer un hook pour récupérer les équipements

**Créer `useEquipments.ts` :**

```typescript
import { useState, useEffect } from "react";
import { Equipment } from "./timeline/timelineData";

export function useEquipments(eventId: string) {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEquipments() {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/events/${eventId}/equipments`);
        const data = await response.json();

        // Adapter si nécessaire
        const adapted = data.map(adaptEquipmentFromAPI);
        setEquipments(adapted);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchEquipments();
  }, [eventId]);

  return { equipments, isLoading, error };
}
```

### Étape 3 : Gérer les modifications en temps réel

Si un équipement est modifié (horaires changés), la timeline doit se mettre à jour :

```typescript
function EventPage({ eventId }) {
  const { equipments } = useEquipments(eventId);

  const handleEquipmentUpdate = (updatedEquipment) => {
    // Mettre à jour dans votre state
    // La timeline se régénérera automatiquement grâce au useEffect
  };

  return (
    <TimelineController
      equipments={equipments}
      onActiveEquipmentsChange={(active) => {
        // Synchroniser avec la carte
      }}
    />
  );
}
```

### Étape 4 : Ajouter des états de chargement

**Modifier `TimelineController.tsx` :**

```typescript
interface TimelineControllerProps {
  equipments?: Equipment[];
  isLoading?: boolean;  // AJOUTER
  onActiveEquipmentsChange?: (activeEquipments: Equipment[]) => void;
}

export function TimelineController({
  equipments = mockEquipments,
  isLoading = false,  // AJOUTER
  onActiveEquipmentsChange
}: TimelineControllerProps) {
  // ...

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-gray-600">Chargement de la timeline...</p>
      </div>
    );
  }

  if (timelineSteps.length === 0) {
    return (
      <div className="p-4 bg-gray-100 rounded">
        <p className="text-gray-600">Aucun équipement à afficher</p>
      </div>
    );
  }

  // ... reste du code
}
```

---

## 🐛 Cas limites gérés

- ✅ Aucun équipement : Affiche un message informatif
- ✅ Un seul step : Le curseur se positionne au centre
- ✅ Actions simultanées : Groupées en un seul point avec badge
- ✅ Fin de timeline : Le Play s'arrête automatiquement
- ✅ Contrôles désactivés pendant Play : Évite les incohérences

---

## 📊 Exemple de flux de données

```
Équipements (API)
    ↓
[TimelineController]
    ↓
generateTimelineSteps()
    ↓
TimelineSteps (état)
    ↓
[TimelineBar] ← currentIndex
    ↓
Points colorés + Curseur
    ↓
onStepClick / Prev / Next / Play
    ↓
currentIndex mis à jour
    ↓
getActiveEquipments()
    ↓
onActiveEquipmentsChange()
    ↓
Carte mise à jour
```

---

## ✅ Checklist d'intégration API

- [ ] Adapter les types TypeScript aux modèles backend
- [ ] Créer un hook/service pour récupérer les équipements
- [ ] Implémenter la gestion du loading/error
- [ ] Connecter le callback `onActiveEquipmentsChange` à la carte
- [ ] Gérer les mises à jour en temps réel (si nécessaire)
- [ ] Tester avec des cas réels (beaucoup d'équipements, événements longs, etc.)
- [ ] Supprimer/commenter les données mock
- [ ] Adapter les formats de date selon la locale
- [ ] Personnaliser les couleurs selon la charte graphique
- [ ] Ajouter des tests unitaires

### Encore à faire

- Update la carte avec les equipements actifs
- Connecter avec l'API
