import { Images } from "lucide-react";
import type { ProductFile } from "../../types/marketplace.types";

type MarketplaceMediaSectionProps = {
  files: ProductFile[];
  productName: string;
};

export function MarketplaceMediaSection({
  files,
  productName,
}: MarketplaceMediaSectionProps) {
  return (
    <div className="p-4 rounded-xl bg-muted/30 dark:bg-popover-dark/30 border border-sidebar/15 dark:border-white/10 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary font-bold text-sm border-b border-sidebar/10 dark:border-white/10 pb-2">
        <Images className="size-4" />
        <span>صور المنتج ({files.length})</span>
      </div>

      {files.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-4">
          لا توجد صور مرفقة لهذا المنتج
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {files.map((file, idx) => (
            <a
              key={file.public_id || `${file.url}-${idx}`}
              href={file.url}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-lg overflow-hidden border border-sidebar/15 dark:border-white/10 bg-white dark:bg-card-dark"
            >
              <img
                src={file.url}
                alt={`${productName} - ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
