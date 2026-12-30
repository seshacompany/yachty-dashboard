export type SidebarNavGroupConfig = {
  id: string;
  label: string;
  itemIds: readonly string[];
};

export const SIDEBAR_NAV_GROUPS: SidebarNavGroupConfig[] = [
  {
    id: "yachts-trips",
    label: "اليخوت والرحلات",
    itemIds: ["rental-yachts", "sales-yachts", "charters", "bookings", "cancellations"],
  },
  {
    id: "marketplace-orders",
    label: "المتجر والطلبات",
    itemIds: ["marketplace-direct", "orders"],
  },
  {
    id: "finance",
    label: "المعاملات المالية",
    itemIds: [
      "payment-transactions",
      "refunds",
      "security-deposits",
      "deposit-disputes",
      "payout-destinations",
      "withdrawal-requests",
      "payouts",
      "listing-subscriptions",
      "wallets",
      "earnings",
      "commission-fees",
    ],
  },
  {
    id: "users-staff",
    label: "المستخدمون والموظفون",
    itemIds: ["users", "employees"],
  },
  {
    id: "messages-reviews",
    label: "الرسائل والتقييمات",
    itemIds: [
      "lead-messages",
      "rental-chats",
      "platform-reviews",
      "rental-reviews",
      "product-reviews",
    ],
  },
  {
    id: "cms-settings",
    label: "إدارة المحتوى",
    itemIds: ["owner-reports", "terms-and-conditions", "frequently-asked-questions"],
  },
];
