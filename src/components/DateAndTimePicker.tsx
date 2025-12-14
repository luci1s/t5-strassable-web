import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function DateAndTimePicker() {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>();
  const [time, setTime] = React.useState("10:30");

  React.useEffect(() => {
    if (!date) return;

    const [hours, minutes] = time.split(":").map(Number);
    const combinedDate = new Date(date);

    combinedDate.setHours(hours);
    combinedDate.setMinutes(minutes);
    combinedDate.setSeconds(0);

    console.log("DateTime sélectionnée :", combinedDate);
  }, [date, time]);

  return (
    <div className="flex gap-4">
      {/* DATE */}
      <div className="flex flex-col gap-3">
        <Label className="px-1">Date</Label>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-36 justify-between font-normal"
            >
              {date ? date.toLocaleDateString("fr-FR") : "Choisir une date"}
              <ChevronDownIcon />
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              onSelect={(selectedDate) => {
                setDate(selectedDate);
                setOpen(false);
                console.log("Date sélectionnée :", selectedDate);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* TIME En fromat 24h ou Am/PM en fonction de la région du navigateur/Ordinateur */}
      <div className="flex flex-col gap-3">
        <Label>Heure</Label>
        <Input
          type="time"
          step="60"
          value={time}
          onChange={(e) => {
            setTime(e.target.value);
            console.log("Heure sélectionnée :", e.target.value);
          }}
          className="bg-background appearance-none
            [&::-webkit-calendar-picker-indicator]:hidden"
        />
      </div>
    </div>
  );
}
