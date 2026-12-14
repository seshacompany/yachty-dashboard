import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";

type TableErrorStateProps = {
  error: unknown;
  fallbackMessage: string;
  isFetching: boolean;
  onRetry: () => void;
};

export function TableErrorState({
  error,
  fallbackMessage,
  isFetching,
  onRetry,
}: TableErrorStateProps) {
  return (
    <div
      dir="rtl"
      className="w-full rounded-2xl border border-destructive/30 bg-destructive/10 p-8 flex flex-col items-center justify-center gap-4 text-center"
    >
      <p className="text-destructive font-bold text-base">
        {getApiErrorMessage(error, fallbackMessage)}
      </p>
      <Button
        type="button"
        onClick={onRetry}
        disabled={isFetching}
        className="bg-primary text-white rounded-lg px-6 py-2 cursor-pointer"
      >
        {isFetching ? "جاري إعادة المحاولة..." : "إعادة المحاولة"}
      </Button>
    </div>
  );
}
