import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

const members = [
    { id: "1", name: "membre1" },
    { id: "2", name: "membre2" },
    { id: "3", name: "membre3" },
]

interface MemberMultiSelectProps {
    value: string[];
    onChange: (value: string[]) => void;
}

export function MemberMultiSelect({ value, onChange }: MemberMultiSelectProps) {
    const [open, setOpen] = useState(false);

    const handleSelect = (memberId: string) => {
        const newValue = value.includes(memberId)
            ? value.filter(id => id !== memberId)
            : [...value, memberId];
        onChange(newValue);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                >
                    {value.length === 0
                        ? "Sélectionner des membres..."
                        : `${value.length} membre(s) sélectionné(s)`}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <Command>
                    <CommandInput placeholder="Rechercher un membre..." />
                    <CommandEmpty>Aucun membre trouvé.</CommandEmpty>
                    <CommandGroup>
                        {members.map((membre) => (
                            <CommandItem
                                key={membre.id}
                                onSelect={() => handleSelect(membre.id)}
                                className="cursor-pointer"
                            >
                                <Check
                                    className={cn(
                                        "mr-2 h-4 w-4",
                                        value.includes(membre.id) ? "opacity-100" : "opacity-0"
                                    )}
                                />
                                {membre.name}
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </Command>
            </PopoverContent>
        </Popover>
    );
}

