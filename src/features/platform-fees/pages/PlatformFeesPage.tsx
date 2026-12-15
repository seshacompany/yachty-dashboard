import { Loader2, Save } from "lucide-react";
import { TableErrorState } from "@/shared/components/TableErrorState";
import { Button } from "@/shared/ui/button";
import { BoatListingFeesCard } from "../components/molecules/BoatListingFeesCard";
import { CommissionsFeesCard } from "../components/molecules/CommissionsFeesCard";
import { HeavyEquipmentFeesCard } from "../components/molecules/HeavyEquipmentFeesCard";
import { PlatformFeesSkeleton } from "../components/molecules/PlatformFeesSkeleton";
import { usePlatformFees } from "../hooks/usePlatformFees";
import { usePlatformFeesForm } from "../hooks/usePlatformFeesForm";

export function PlatformFeesPage() {
  const { data, isLoading, isError, error, refetch, isFetching } = usePlatformFees();
  const { register, errors, onSubmit, isPending } = usePlatformFeesForm(data?.data);

  return (
    <div dir="rtl" className="w-full flex flex-col gap-6">
      <h2 className="text-xl font-bold text-navy dark:text-coastal-white">
        إعدادات الرسوم والعمولات
      </h2>

      {isLoading ? (
        <PlatformFeesSkeleton />
      ) : isError ? (
        <TableErrorState
          error={error}
          fallbackMessage="تعذر تحميل إعدادات الرسوم والعمولات"
          isFetching={isFetching}
          onRetry={() => refetch()}
        />
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <BoatListingFeesCard register={register} errors={errors} disabled={isPending} />
          <HeavyEquipmentFeesCard register={register} errors={errors} disabled={isPending} />
          <CommissionsFeesCard register={register} errors={errors} disabled={isPending} />

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={isPending} className="px-6 flex items-center gap-2 bg-primary text-white hover:bg-primary/90 cursor-pointer">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              <span>{isPending ? "جاري الحفظ..." : "حفظ التعديلات"}</span>
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
