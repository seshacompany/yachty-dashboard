import { X, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

type DebouncedFilterInputProps = {
  paramKey: string;
  placeholder: string;
  icon: LucideIcon;
  delay?: number;
};

export function DebouncedFilterInput({
  paramKey,
  placeholder,
  icon: Icon,
  delay = 400,
}: DebouncedFilterInputProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlValue = searchParams.get(paramKey) ?? "";
  const [value, setValue] = useState(urlValue);

  useEffect(() => setValue(urlValue), [urlValue]);

  useEffect(() => {
    if (value.trim() === urlValue) return;
    const timer = setTimeout(() => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const trimmed = value.trim();
        if (trimmed) next.set(paramKey, trimmed);
        else next.delete(paramKey);
        next.set("page", "1");
        return next;
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [value, urlValue, paramKey, delay, setSearchParams]);

  const handleClear = () => {
    setValue("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(paramKey);
      next.set("page", "1");
      return next;
    });
  };

  return (
    <div className="p-2 border rounded-lg border-sidebar/20 dark:border-white/20 bg-white dark:bg-card-dark flex gap-2 items-center">
      <Icon size={17} className="text-sidebar/60 dark:text-white/60 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="focus:outline-none text-sidebar dark:text-white placeholder:text-sidebar/50 dark:placeholder:text-white/40 flex-1 text-sm bg-transparent min-w-0"
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="text-sidebar/50 dark:text-white/40 hover:text-sidebar dark:hover:text-white cursor-pointer"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
