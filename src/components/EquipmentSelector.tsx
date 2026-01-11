import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { EquipmentType, equipmentTypeLabels } from "@/data/equipment.ts";

interface EquipmentSelectorProps {
  selectedEquipment: EquipmentType | null | undefined;
  onEquipmentChange: (equipment: EquipmentType) => void;
  disabled: boolean;
}

export default function EquipmentSelector({
  selectedEquipment,
  onEquipmentChange,
  disabled
}: EquipmentSelectorProps) {
  return (
    <Select
      onValueChange={(value) => onEquipmentChange(value as EquipmentType)}
      disabled={disabled}
      value={selectedEquipment ?? undefined}
    >
      <SelectTrigger className='w-full'>
        <SelectValue placeholder="Type d'équipement" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={EquipmentType.HERAS_BARRIERS}>
          {equipmentTypeLabels[EquipmentType.HERAS_BARRIERS]}
        </SelectItem>
        <SelectItem value={EquipmentType.VAUBAN_BARRIERS}>
          {equipmentTypeLabels[EquipmentType.VAUBAN_BARRIERS]}
        </SelectItem>
        <SelectItem value={EquipmentType.CONCRETE_BLOCKS}>
          {equipmentTypeLabels[EquipmentType.CONCRETE_BLOCKS]}
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

