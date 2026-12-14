import { getApiErrorMessage } from "@/lib/axios";
import { Button } from "@/shared/ui/button";
import { Skeleton } from "@/shared/ui/skeleton";

type DialogStateViewProps = {
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  fallbackMessage: string;
  isFetching: boolean;
  onRetry: () => void;
};

export function DialogStateView({
  isLoading,
  isError,
  error,
  fallbackMessage,
  isFetching,
  onRetry,
}: DialogStateViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 py-4">
        <Skeleton className="h-28 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 flex flex-col items-center justify-center gap-4 text-center">
        <p className="text-destructive font-semibold text-sm">
          {getApiErrorMessage(error, fallbackMessage)}
        </p>
        <Button
          type="button"
          onClick={onRetry}
          disabled={isFetching}
          className="bg-primary text-white px-5 cursor-pointer"
        >
          {isFetching ? "جاري إعادة المحاولة..." : "إعادة المحاولة"}
        </Button>
      </div>
    );
  }

  return null;
}
