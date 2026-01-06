// TimelineController.tsx - Composant principal de la Timeline

import React, { useState, useEffect } from "react";
import {
  type Equipment,
  type TimelineStep,
  mockEquipments,
} from "./timelineData";
import { generateTimelineSteps, formatDateTime } from "./timelineUtils";
import { TimelineBar } from "./TimelineBar";
import { Button } from "../ui/button";

interface TimelineControllerProps {
  equipments?: Equipment[]; // Optionnel, utilise mockEquipments par défaut
  onActiveEquipmentsChange?: (activeEquipments: Equipment[]) => void; // Callback pour la carte
}

export function TimelineController({
  equipments = mockEquipments,
  onActiveEquipmentsChange,
}: TimelineControllerProps) {
  // État principal
  const [timelineSteps, setTimelineSteps] = useState<TimelineStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Générer les steps au chargement et quand les équipements changent
  useEffect(() => {
    const steps = generateTimelineSteps(equipments);
    setTimelineSteps(steps);
    setCurrentStepIndex(0); // Reset au début
  }, [equipments]);

  // Logique du mode Play automatique
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isPlaying && timelineSteps.length > 0) {
      interval = setInterval(() => {
        setCurrentStepIndex((prevIndex) => {
          // Si on arrive à la fin, on arrête
          if (prevIndex >= timelineSteps.length - 1) {
            setIsPlaying(false);
            return prevIndex;
          }
          return prevIndex + 1;
        });
      }, 500); // 2 actions par seconde = 500ms
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, timelineSteps.length]);

  // Calculer les équipements actifs et notifier le parent (pour la carte)
  useEffect(() => {
    if (timelineSteps.length > 0 && timelineSteps[currentStepIndex]) {
      const currentDatetime = timelineSteps[currentStepIndex].datetime;
      const currentTime = new Date(currentDatetime).getTime();

      const activeEquipments = equipments.filter((eq) => {
        const miseEnPlaceTime = new Date(eq.mise_en_place).getTime();
        const retraitTime = new Date(eq.retrait).getTime();
        return currentTime >= miseEnPlaceTime && currentTime <= retraitTime;
      });

      if (onActiveEquipmentsChange) {
        onActiveEquipmentsChange(activeEquipments);
      }
    }
  }, [currentStepIndex, timelineSteps, equipments, onActiveEquipmentsChange]);

  // Handlers
  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentStepIndex < timelineSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Cas où il n'y a pas d'équipements
  if (timelineSteps.length === 0) {
    return (
      <div className="p-4 bg-gray-100 rounded">
        <p className="text-gray-600">
          Aucun équipement à afficher sur la timeline
        </p>
      </div>
    );
  }

  const currentStep = timelineSteps[currentStepIndex];
  const canGoPrev = currentStepIndex > 0;
  const canGoNext = currentStepIndex < timelineSteps.length - 1;

  return (
    <div className="w-full p-6 bg-white rounded-lg shadow">
      {/* Titre */}
      <h2 className="text-xl font-bold mb-4">Timeline - Événement</h2>

      {/* Affichage date/heure actuelle */}
      <p>Date et heure actuelle : {formatDateTime(currentStep.datetime)}</p>

      {/* TimelineBar */}
      <TimelineBar
        steps={timelineSteps}
        currentIndex={currentStepIndex}
        onStepClick={(index) => !isPlaying && setCurrentStepIndex(index)}
        disabled={isPlaying}
      />
      {/* Contrôles */}
      <div className="flex gap-3 justify-center mb-6">
        <Button
          onClick={handlePrev}
          disabled={!canGoPrev || isPlaying}
          className="px-6 py-2 bg-gray-400 rounded hover:bg-gray-500 
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors"
        >
          ◀️ Prev
        </Button>

        <Button
          onClick={handleTogglePlay}
          className="px-6 py-2 bg-blue-500 text-white rounded 
                     hover:bg-blue-600 transition-colors font-medium"
        >
          {isPlaying ? "⏸️ Pause" : "▶️ Play"}
        </Button>

        <Button
          onClick={handleNext}
          disabled={!canGoNext || isPlaying}
          className="px-6 py-2 bg-gray-400 rounded hover:bg-gray-500 
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors"
        >
          Next ▶️
        </Button>
      </div>

      {/* Panel des actions actuelles */}
      <div className="p-4 bg-gray-50 rounded">
        <h3 className="font-semibold mb-3">
          Actions à cet instant: {currentStep.actions.length}
        </h3>

        {/* Grouper par type */}
        {(() => {
          const misesEnPlace = currentStep.actions.filter(
            (a) => a.type === "mise_en_place"
          );
          const retraits = currentStep.actions.filter(
            (a) => a.type === "retrait"
          );

          return (
            <>
              {misesEnPlace.length > 0 && (
                <div className="mb-3">
                  <p className="text-sm font-medium text-green-600 mb-1">
                    🟢 Mises en place ({misesEnPlace.length})
                  </p>
                  <ul className="ml-6 space-y-1">
                    {misesEnPlace.map((action) => (
                      <li key={action.id} className="text-sm">
                        • {action.equipment.type}{" "}
                        {action.equipment.nom && `- ${action.equipment.nom}`} (×
                        {action.equipment.nombre})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {retraits.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-red-600 mb-1">
                    🔴 Retraits ({retraits.length})
                  </p>
                  <ul className="ml-6 space-y-1">
                    {retraits.map((action) => (
                      <li key={action.id} className="text-sm">
                        • {action.equipment.type}{" "}
                        {action.equipment.nom && `- ${action.equipment.nom}`} (×
                        {action.equipment.nombre})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          );
        })()}
      </div>
      {/* Debug info (à retirer en prod) */}
      <div className="mt-4 p-2 bg-yellow-50 rounded text-xs text-gray-600">
        <p>
          Debug: Step {currentStepIndex + 1}/{timelineSteps.length} | Playing:{" "}
          {isPlaying ? "Yes" : "No"}
        </p>
      </div>
    </div>
  );
}
