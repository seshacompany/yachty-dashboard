import { cn } from "@/lib/utils";
import { EQUIPMENT_CLASS_CONFIG } from "../../data/marketplace.constants";
import type { EquipmentClass } from "../../types/marketplace.types";

type EquipmentClassBadgeProps = {
  equipmentClass: EquipmentClass;
  className?: string;
};

export function EquipmentClassBadge({
  equipmentClass,
  className,
}: EquipmentClassBadgeProps) {
  const config = EQUIPMENT_CLASS_CONFIG[equipmentClass] ?? {
    label: equipmentClass,
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}
