import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { SIDEBAR_NAV_GROUPS } from "@/features/home/data/sidebarGroups";
import type { SidebarNavItemConfig } from "@/features/home/data/sidebarNav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/ui/accordion";
import { SidebarNavRow } from "./SidebarNavRow";

type Props = { items: SidebarNavItemConfig[] };

export function SidebarNavGroupedMenu({ items }: Props) {
  const { pathname } = useLocation();
  const itemMap = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  const analyticsItem = itemMap.get("analytics");

  const visibleGroups = useMemo(
    () =>
      SIDEBAR_NAV_GROUPS.map((g) => ({
        ...g,
        items: g.itemIds.map((id) => itemMap.get(id)).filter((i): i is SidebarNavItemConfig => Boolean(i)),
      })).filter((g) => g.items.length > 0),
    [itemMap],
  );

  const activeGroupId = useMemo(
    () => visibleGroups.find((g) => g.items.some((i) => pathname === i.to || pathname.startsWith(`${i.to}/`)))?.id,
    [visibleGroups, pathname],
  );

  return (
    <div className="flex flex-col gap-1.5">
      {analyticsItem && <SidebarNavRow item={analyticsItem} />}
      <Accordion type="single" collapsible defaultValue={activeGroupId} className="flex flex-col gap-1">
        {visibleGroups.map((group) => (
          <AccordionItem key={group.id} value={group.id}>
            <AccordionTrigger className="rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground">
              <span className="truncate">{group.label}</span>
            </AccordionTrigger>
            <AccordionContent className="ps-2">
              {group.items.map((item) => (
                <SidebarNavRow key={item.id} item={item} />
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
