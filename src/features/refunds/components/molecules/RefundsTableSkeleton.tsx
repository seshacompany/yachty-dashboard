import { Skeleton } from "@/shared/ui/skeleton";

export function RefundsTableSkeleton() {
  return (
    <tbody className="divide-y divide-border/50">
      {Array.from({ length: 6 }).map((_, i) => (
        <tr key={i} className="hover:bg-transparent">
          <td className="px-4 py-3"><Skeleton className="h-4 w-5 rounded" /></td>
          <td className="px-4 py-3"><Skeleton className="h-5 w-24 rounded-full" /></td>
          <td className="px-4 py-3"><Skeleton className="h-4 w-28" /></td>
          <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
          <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
          <td className="px-4 py-3"><Skeleton className="h-5 w-20 rounded-full" /></td>
          <td className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
        </tr>
      ))}
    </tbody>
  );
}
