import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";

type FilterSelectOption = {
  value: string;
  label: string;
};

type FilterSelectProps = {
  value: string;
  placeholder: string;
  allLabel: string;
  options: readonly FilterSelectOption[];
  onValueChange: (value: string) => void;
};

export function FilterSelect({
  value,
  placeholder,
  allLabel,
  options,
  onValueChange,
}: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full bg-white dark:bg-card-dark text-sidebar dark:text-white border-sidebar/20 dark:border-white/20">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent
        dir="rtl"
        className="bg-popover dark:bg-card-dark text-sidebar dark:text-white"
      >
        <SelectItem value="all">{allLabel}</SelectItem>
        {options.map((opt) => (
          <SelectItem key={opt.value} value={opt.value}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
