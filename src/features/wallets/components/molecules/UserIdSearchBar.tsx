import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

export function UserIdSearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlUserId = searchParams.get("userId") ?? "";
  const [inputValue, setInputValue] = useState(urlUserId);

  useEffect(() => setInputValue(urlUserId), [urlUserId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (trimmed) next.set("userId", trimmed);
      else next.delete("userId");
      next.delete("page");
      return next;
    });
  };

  const handleClear = () => {
    setInputValue("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("userId");
      next.delete("page");
      return next;
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <div className="relative flex-1 min-w-[240px]">
        <Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="أدخل معرّف العميل (User ID)..." dir="ltr" className="bg-white dark:bg-card-dark border-sidebar/20 dark:border-white/20 text-end" />
      </div>
      <Button type="submit" className="bg-primary text-white hover:bg-primary/90 px-4 flex items-center gap-1.5 cursor-pointer">
        <Search className="size-4" /><span>بحث</span>
      </Button>
      {(urlUserId || inputValue) && (
        <Button type="button" variant="outline" onClick={handleClear} className="px-4 flex items-center gap-1.5 cursor-pointer">
          <X className="size-4" /><span>مسح</span>
        </Button>
      )}
    </form>
  );
}
