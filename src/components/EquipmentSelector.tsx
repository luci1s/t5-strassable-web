import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import {SafetyEquipmentTypeModel} from "@/api";

interface EquipmentSelectorProps {
  selectedEquipment: SafetyEquipmentTypeModel | null | undefined;
  onEquipmentChange: (equipment: SafetyEquipmentTypeModel) => void;
  disabled: boolean;
}

export default function EquipmentSelector({
  selectedEquipment,
  onEquipmentChange,
  disabled
}: EquipmentSelectorProps) {
  return (
    <Select
      onValueChange={(value) => onEquipmentChange(value as SafetyEquipmentTypeModel)}
      disabled={disabled}
      value={selectedEquipment ?? undefined}
    >
      <SelectTrigger className='w-full'>
        <SelectValue placeholder="Type d'équipement" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={SafetyEquipmentTypeModel.Obstacle}>
          {SafetyEquipmentTypeModel.Obstacle}
        </SelectItem>
        {/*<SelectItem value={SafetyEquipmentTypeModel.Vehicle}>*/}
        {/*  {SafetyEquipmentTypeModel.Vehicle}*/}
        {/*</SelectItem>*/}
      </SelectContent>
    </Select>
  );
}

