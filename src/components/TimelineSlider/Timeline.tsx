import { useState, useEffect, useRef } from "react";
import { Play, Pause, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { DateAndTimePicker } from "@/components/DateAndTimePicker";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { GetAllSafetyEquipmentsResponse } from "@/api";

type TimelineSpeed = "10min" | "30min" | "1h" | "3h";

type TimelineProps = {
  projectStart: string;
  projectEnd: string;
  equipments: GetAllSafetyEquipmentsResponse[];
  onActiveSafetyEquipmentsChange: (
    filteredEquipments: GetAllSafetyEquipmentsResponse[]
  ) => void;
};

// Convertit la vitesse en millisecondes par seconde réelle
const SPEED_TO_MS: Record<TimelineSpeed, number> = {
  "10min": 10 * 60 * 1000, // 10 minutes par seconde réelle
  "30min": 30 * 60 * 1000, // 30 minutes par seconde réelle
  "1h": 60 * 60 * 1000, // 1 heure par seconde réelle
  "3h": 3 * 60 * 60 * 1000, // 3 heures par seconde réelle
};

export function Timeline({
  projectStart,
  projectEnd,
  equipments,
  onActiveSafetyEquipmentsChange,
}: TimelineProps) {
  const startDate = new Date(projectStart);
  const endDate = new Date(projectEnd);
  const totalDuration = endDate.getTime() - startDate.getTime();

  const [currentTime, setCurrentTime] = useState<Date>(startDate);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<TimelineSpeed>("1h");
  const [datePickerOpen, setDatePickerOpen] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastUpdateRef = useRef<number>(Date.now());

  // Calcule le pourcentage de progression
  const progress =
    ((currentTime.getTime() - startDate.getTime()) / totalDuration) * 100;

  // Gère le play/pause
  useEffect(() => {
    if (isPlaying) {
      lastUpdateRef.current = Date.now();

      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const deltaRealTime = now - lastUpdateRef.current;
        lastUpdateRef.current = now;

        setCurrentTime((prevTime) => {
          const timelineIncrement = (deltaRealTime / 1000) * SPEED_TO_MS[speed];
          const newTime = new Date(prevTime.getTime() + timelineIncrement);

          // Stop si on dépasse la fin
          if (newTime.getTime() >= endDate.getTime()) {
            setIsPlaying(false);
            return endDate;
          }

          return newTime;
        });
      }, 50); // Update toutes les 50ms pour une animation fluide
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed, endDate]);

  // Callback quand le temps change - Filtre les équipements actifs
  useEffect(() => {
    console.log("🔍 useEffect filtrage déclenché");
    const filteredEquipments = equipments.filter((equipment) => {
      // Trouve l'action SET (pose) et UNSET (retrait) les plus récentes
      const setAction = equipment.actions
        .filter((action) => action.type === "SET")
        .sort(
          (a, b) =>
            new Date(b.realizedAt).getTime() - new Date(a.realizedAt).getTime()
        )[0];

      const unsetAction = equipment.actions
        .filter((action) => action.type === "UNSET")
        .sort(
          (a, b) =>
            new Date(b.realizedAt).getTime() - new Date(a.realizedAt).getTime()
        )[0];

      // Si pas de SET, l'équipement n'a jamais été posé
      if (!setAction) return false;

      const setDate = new Date(setAction.realizedAt);
      const currentTimestamp = currentTime.getTime();

      // Si pas de UNSET, l'équipement est actif après le SET
      if (!unsetAction) {
        return currentTimestamp >= setDate.getTime();
      }

      const unsetDate = new Date(unsetAction.realizedAt);

      // L'équipement est actif entre SET et UNSET
      return (
        currentTimestamp >= setDate.getTime() &&
        currentTimestamp <= unsetDate.getTime()
      );
    });

    console.log(
      "Equipments filtered à ",
      currentTime,
      " : ",
      filteredEquipments
    );
    onActiveSafetyEquipmentsChange(filteredEquipments);
  }, [currentTime, equipments, onActiveSafetyEquipmentsChange]);

  // Gère le changement du slider
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    const newTime = new Date(
      startDate.getTime() + (totalDuration * value) / 100
    );
    setCurrentTime(newTime);
  };

  // Gère le changement via DateTimePicker
  const handleDateTimeChange = (newDate: Date | undefined) => {
    if (newDate) {
      // Clamp la date entre start et end
      const clampedTime = Math.max(
        startDate.getTime(),
        Math.min(newDate.getTime(), endDate.getTime())
      );
      setCurrentTime(new Date(clampedTime));
      setDatePickerOpen(false);
    }
  };

  // Toggle play/pause
  const togglePlay = () => {
    // Si on est à la fin, on recommence
    if (currentTime.getTime() >= endDate.getTime()) {
      setCurrentTime(startDate);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full h-full bg-white rounded-lg shadow-lg border border-slate-200 p-4 flex items-center">
      <div className="flex items-center gap-3 w-full">
        {/* Play/Pause Button */}
        <Button
          onClick={togglePlay}
          size="icon"
          className="h-9 w-9 flex-shrink-0"
          aria-label={isPlaying ? "Pause" : "Lecture"}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 ml-0.5" />
          )}
        </Button>

        {/* Speed Selector */}
        <Select
          value={speed}
          onValueChange={(value) => setSpeed(value as TimelineSpeed)}
        >
          <SelectTrigger
            className="w-[90px] h-9 text-xs"
            aria-label="Vitesse de lecture"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10min">10 min</SelectItem>
            <SelectItem value="30min">30 min</SelectItem>
            <SelectItem value="1h">1 h</SelectItem>
            <SelectItem value="3h">3 h</SelectItem>
          </SelectContent>
        </Select>

        {/* Slider Container */}
        <div className="flex-1 relative px-2">
          {/* Tooltip */}
          <div
            className="absolute transition-all duration-100 pointer-events-none z-10"
            style={{
              left: `calc(${progress}% - 40px)`,
              top: "-26px",
            }}
            aria-hidden="true"
          >
            <div className="bg-slate-800 text-white text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
              {format(currentTime, "dd/MM HH:mm", { locale: fr })}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[4px] border-r-[4px] border-t-[4px] border-transparent border-t-slate-800"></div>
            </div>
          </div>

          {/* Slider Track */}
          <div className="relative h-1.5 bg-slate-200 rounded-full">
            {/* Progress Bar */}
            <div
              className="absolute h-full bg-blue-600 rounded-full transition-all duration-100"
              style={{ width: `${Math.min(progress, 100)}%` }}
              aria-hidden="true"
            ></div>

            {/* Slider Input */}
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress}
              onChange={handleSliderChange}
              className="absolute w-full h-1.5 opacity-0 cursor-pointer z-20"
              aria-label="Curseur de temps"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-valuetext={format(currentTime, "dd/MM HH:mm", {
                locale: fr,
              })}
            />

            {/* Custom Thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-600 rounded-full shadow cursor-pointer transition-transform hover:scale-110 pointer-events-none"
              style={{ left: `calc(${Math.min(progress, 100)}% - 8px)` }}
              aria-hidden="true"
            ></div>
          </div>

          {/* Start and End Labels */}
          <div className="flex justify-between mt-1.5 text-[10px] text-slate-500">
            <span>{format(startDate, "dd/MM HH:mm", { locale: fr })}</span>
            <span>{format(endDate, "dd/MM HH:mm", { locale: fr })}</span>
          </div>
        </div>

        {/* DateTimePicker Popover */}
        <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="h-9 px-2.5 text-xs font-medium whitespace-nowrap flex-shrink-0"
              aria-label="Choisir une date et heure précise"
            >
              <Calendar className="h-3.5 w-3.5 mr-1.5" />
              {format(currentTime, "dd/MM HH:mm", { locale: fr })}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-4" align="end">
            <DateAndTimePicker
              value={currentTime}
              onChange={handleDateTimeChange}
              dateLabel="Date"
              timeLabel="Heure"
              placeholder="Choisir une date"
              showSeconds={false}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
