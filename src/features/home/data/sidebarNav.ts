import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Anchor,
  ArrowDownToLine,
  ArrowUpRight,
  Award,
  Ban,
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Compass,
  CreditCard,
  FileText,
  HelpCircle,
  Landmark,
  Mail,
  MessageCircleCheck,
  MessageSquare,
  Percent,
  Repeat,
  RotateCcw,
  Scale,
  Shield,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Star,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { StaffPermission } from "@/features/employees/types";

const Analysis = lazy(() =>
  import("../pages/Analysis").then((m) => ({ default: m.Analysis })),
);

const ReviewsPage = lazy(() =>
  import("@/features/reviews/pages/ReviewsPage").then((m) => ({ default: m.ReviewsPage })),
);

const MessagesPage = lazy(() =>
  import("@/features/messages/pages/MessagesPage").then((m) => ({ default: m.MessagesPage })),
);

const FrequentlyAskedQuestionsPage = lazy(() =>
  import("@/features/faq/pages/FrequentlyAskedQuestionsPage").then((m) => ({ default: m.FrequentlyAskedQuestionsPage })),
);

const TermsConditionsPage = lazy(() =>
  import("@/features/termsConditions/pages/TermsConditionsPage").then((m) => ({ default: m.TermsConditionsPage })),
);

const EmployeesPage = lazy(() =>
  import("@/features/employees/pages/EmployeesPage").then((m) => ({ default: m.EmployeesPage })),
);

const CustomersPage = lazy(() =>
  import("@/features/customers/pages/CustomersPage").then((m) => ({ default: m.CustomersPage })),
);

const RentalsPage = lazy(() =>
  import("@/features/rentals/pages/RentalsPage").then((m) => ({ default: m.RentalsPage })),
);

const BoatSalesPage = lazy(() =>
  import("@/features/boat-sales/pages/BoatSalesPage").then((m) => ({ default: m.BoatSalesPage })),
);

const MarketplaceDirectPage = lazy(() =>
  import("@/features/marketplace/pages/MarketplaceDirectPage").then((m) => ({
    default: m.MarketplaceDirectPage,
  })),
);

const OrdersPage = lazy(() =>
  import("@/features/orders/pages/OrdersPage").then((m) => ({
    default: m.OrdersPage,
  })),
);

const RefundsPage = lazy(() => import("@/features/refunds/pages/RefundsPage"));

const SecurityDepositsPage = lazy(
  () => import("@/features/security-deposits/pages/SecurityDepositsPage"),
);

const DepositDisputesPage = lazy(
  () => import("@/features/deposit-disputes/pages/DepositDisputesPage"),
);

const PaymentsPage = lazy(() =>
  import("@/features/payments/pages/PaymentsPage").then((m) => ({
    default: m.PaymentsPage,
  })),
);

const ChartersPage = lazy(() =>
  import("@/features/charters/pages/ChartersPage").then((m) => ({
    default: m.ChartersPage,
  })),
);

const PayoutDestinationsPage = lazy(() =>
  import(
    "@/features/payout-destinations/pages/PayoutDestinationsPage"
  ).then((m) => ({
    default: m.PayoutDestinationsPage,
  })),
);

const WithdrawalRequestsPage = lazy(() =>
  import(
    "@/features/withdrawal-requests/pages/WithdrawalRequestsPage"
  ).then((m) => ({
    default: m.WithdrawalRequestsPage,
  })),
);

const PayoutsPage = lazy(() =>
  import("@/features/payouts/pages/PayoutsPage").then((m) => ({
    default: m.PayoutsPage,
  })),
);

const PlatformFeesPage = lazy(() =>
  import("@/features/platform-fees/pages/PlatformFeesPage").then((m) => ({
    default: m.PlatformFeesPage,
  })),
);

const WalletsPage = lazy(() =>
  import("@/features/wallets/pages/WalletsPage").then((m) => ({
    default: m.WalletsPage,
  })),
);

const EarningsPage = lazy(() =>
  import("@/features/wallets/pages/EarningsPage").then((m) => ({
    default: m.EarningsPage,
  })),
);

const ListingSubscriptionsPage = lazy(() =>
  import("@/features/listing-subscriptions/pages/ListingSubscriptionsPage").then((m) => ({
    default: m.ListingSubscriptionsPage,
  })),
);

const BookingsPage = lazy(() =>
  import("@/features/bookings/pages/BookingsPage").then((m) => ({
    default: m.BookingsPage,
  })),
);

const CancellationsPage = lazy(() =>
  import("@/features/cancellations/pages/CancellationsPage").then((m) => ({
    default: m.CancellationsPage,
  })),
);

export type SidebarNavItemConfig = {
  id: string;
  label: string;
  title?: string;
  description?: string;
  Children?: ComponentType | LazyExoticComponent<ComponentType>;
  endpoint?: string;
  to: string;
  icon: LucideIcon;
  permission?: StaffPermission;
};

export const PERMISSION_ROUTES: Record<StaffPermission, string> = {
  users: "/users",
  staff: "/staff",
  notifications: "/messages/leads",
  boat_sales: "/yachts/sales",
  rentals: "/yachts/rental",
  charters: "/yachts/charters",
  marketplace: "/marketplace/direct",
  platform_fees: "/finance/platform-fees",
  payments: "/finance/transactions",
  listing_subscriptions: "/finance/listing-subscriptions",
  wallets: "/finance/wallets",
  withdrawals: "/finance/withdrawal-requests",
  payouts: "/finance/payouts",
  orders: "/orders",
  bookings: "/bookings",
  refunds: "/finance/refunds",
  cancellations: "/bookings/cancellations",
  security_deposits: "/finance/security-deposits",
  deposit_disputes: "/finance/deposit-disputes",
};

export const SIDEBAR_NAV_ITEMS: SidebarNavItemConfig[] = [
  {
    id: "analytics",
    label: "التحليلات",
    title: "لوحة التحليلات والإحصائيات",
    description: "متابعة مؤشرات الأداء العامة، حجم المعاملات المالية، ونشاط المنصة اللحظي.",
    to: "/",
    Children: Analysis,
    icon: BarChart3,
  },
  {
    id: "rental-yachts",
    label: "اليخوت (الإيجار)",
    title: "إدارة يخوت الإيجار",
    description: "مراجعة واعتماد عروض اليخوت المخصصة للتأجير، جداول الحجوزات والأسعار.",
    to: "/yachts/rental",
    Children: RentalsPage,
    icon: Anchor,
    permission: "rentals",
  },
  {
    id: "sales-yachts",
    label: "اليخوت (البيع)",
    title: "إدارة يخوت البيع",
    description: "إدارة ومراجعة إعلانات بيع اليخوت والمراكب والتحقق من وثائق الملكية.",
    to: "/yachts/sales",
    Children: BoatSalesPage,
    icon: Ship,
    permission: "boat_sales",
  },
  {
    id: "charters",
    label: "الرحلات البحرية",
    title: "إدارة الرحلات البحرية ",
    description: "مراجعة واعتماد رحلات اليخوت متعددة الأيام، مسارات الإبحار، الطاقم، والأسعار اليومية.",
    to: "/yachts/charters",
    Children: ChartersPage,
    icon: Compass,
    permission: "charters",
  },
  {
    id: "bookings",
    label: "الحجوزات ",
    title: "إدارة الحجوزات",
    description: "متابعة حجوزات اليخوت والرحلات البحرية وحالات الدفع والتنفيذ.",
    to: "/bookings",
    Children: BookingsPage,
    icon: CalendarCheck,
    permission: "bookings",
  },
  {
    id: "cancellations",
    label: "طلبات الإلغاء",
    title: "إدارة طلبات الإلغاء",
    description: "استعراض طلبات إلغاء الحجوزات، رسوم الإلغاء، ومبالغ الاسترداد.",
    to: "/bookings/cancellations",
    Children: CancellationsPage,
    icon: Ban,
    permission: "cancellations",
  },
  {
    id: "refunds",
    label: "المبالغ المستردة",
    title: "إدارة المبالغ المستردة (Refunds)",
    description: "استعراض عمليات الاسترداد المالي للحجوزات والطلبات والتأمينات وحالات تنفيذها.",
    to: "/finance/refunds",
    Children: RefundsPage,
    icon: RotateCcw,
    permission: "refunds",
  },
  {
    id: "security-deposits",
    label: "مبالغ التأمين",
    title: "إدارة مبالغ التأمين (Security Deposits)",
    description: "استعراض مبالغ التأمين المحتجزة والمستردة والمتنازع عليها والمرتبطة بالحجوزات.",
    to: "/finance/security-deposits",
    Children: SecurityDepositsPage,
    icon: Shield,
    permission: "security_deposits",
  },
  {
    id: "deposit-disputes",
    label: "نزاعات التأمين",
    title: "إدارة نزاعات مبالغ التأمين (Deposit Disputes)",
    description: "مراجعة نزاعات مبالغ التأمين والمرفقات واتخاذ القرار النهائي بشأن الاسترداد أو المصادرة.",
    to: "/finance/deposit-disputes",
    Children: DepositDisputesPage,
    icon: Scale,
    permission: "deposit_disputes",
  },
  {
    id: "marketplace-direct",
    label: "المتجر المباشر",
    title: "أدوات البيع ومستلزمات الصيد",
    description: "إدارة مستلزمات الصيد والقطع الخفيفة التي تتم عمليات بيعها وشحنها عبر المنصة.",
    to: "/marketplace/direct",
    Children: MarketplaceDirectPage,
    icon: ShoppingBag,
    permission: "marketplace",
  },
  {
    id: "orders",
    label: "الطلبات",
    title: "إدارة الطلبات",
    description: "متابعة طلبات الشراء، تفاصيل الشحن، حالات الدفع، وصافي مستحقات البائعين.",
    to: "/orders",
    Children: OrdersPage,
    icon: ClipboardList,
    permission: "orders",
  },
  {
    id: "users",
    label: "المستخدمين",
    title: "إدارة حسابات المستخدمين",
    description: "إدارة الحسابات المسجلة بالمنصة، سجل النشاطات، وحالات الحسابات.",
    to: "/users",
    Children: CustomersPage,
    icon: Users,
    permission: "users",
  },
  {
    id: "payment-transactions",
    label: "عمليات الدفع",
    title: "سجل المدفوعات والمعاملات",
    description: "تتبع كافة المدفوعات الإلكترونية، الحجوزات، المحافظ المالية وحالات السداد.",
    to: "/finance/transactions",
    Children: PaymentsPage,
    icon: CreditCard,
    permission: "payments",
  },
  {
    id: "payout-destinations",
    label: "وسائل السحب",
    title: "إدارة وتوثيق وسائل السحب البنكية",
    description: "مراجعة وتوثيق الحسابات البنكية ووسائل السحب المسجلة للملاك والشركات بالمنصة.",
    to: "/finance/payout-destinations",
    Children: PayoutDestinationsPage,
    icon: Landmark,
    permission: "payouts",
  },
  {
    id: "withdrawal-requests",
    label: "طلبات السحب",
    title: "إدارة طلبات السحب المالي",
    description: "مراجعة واعتماد أو رفض طلبات سحب الأرصدة المقدمة من الملاك والشركات.",
    to: "/finance/withdrawal-requests",
    Children: WithdrawalRequestsPage,
    icon: ArrowDownToLine,
    permission: "withdrawals",
  },
  {
    id: "payouts",
    label: "التحويلات المالية",
    title: "إدارة ومتابعة التحويلات المالية",
    description: "متابعة التحويلات المالية المنفذة عبر بوابة الدفع وتسوية حالات التحويل للحسابات البنكية.",
    to: "/finance/payouts",
    Children: PayoutsPage,
    icon: ArrowUpRight,
    permission: "payouts",
  },
  {
    id: "listing-subscriptions",
    label: "اشتراكات الإدراج",
    title: "إدارة اشتراكات الإدراج",
    description: "متابعة اشتراكات إدراج اليخوت والمنتجات الشهرية وحالات السداد.",
    to: "/finance/listing-subscriptions",
    Children: ListingSubscriptionsPage,
    icon: Repeat,
    permission: "listing_subscriptions",
  },
  {
    id: "wallets",
    label: "محافظ العملاء",
    title: "إدارة محافظ العملاء",
    description: "استعراض أرصدة المحافظ المتاحة والمعلقة والمسحوبة لكل عميل.",
    to: "/finance/wallets",
    Children: WalletsPage,
    icon: Wallet,
    permission: "wallets",
  },
  {
    id: "earnings",
    label: "أرباح العملاء",
    title: "إدارة أرباح العملاء",
    description: "متابعة سجل أرباح الطلبات والحجوزات وتواريخ إتاحتها لكل عميل.",
    to: "/finance/earnings",
    Children: EarningsPage,
    icon: TrendingUp,
    permission: "wallets",
  },
  {
    id: "employees",
    label: "الموظفين",
    title: "إدارة فريق العمل والصلاحيات",
    description: "إدارة حسابات موظفي لوحة التحكم وتوزيع الأدوار والصلاحيات الإدارية.",
    to: "/staff",
    Children: EmployeesPage,
    icon: ShieldCheck,
    permission: "staff",
  },
  {
    id: "lead-messages",
    label: "الرسائل",
    title: "رسائل واستفسارات الموقع",
    description: "استعراض وإدارة الرسائل والاستفسارات الواردة من نماذج الاتصال والـ CTA بالموقع.",
    to: "/messages/leads",
    Children: MessagesPage,
    icon: Mail,
    permission: "notifications",
  },
  {
    id: "rental-chats",
    label: "محادثات الإيجار",
    title: "مراقبة محادثات التأجير",
    description: "متابعة وتدقيق المحادثات المباشرة بين المؤجرين والمستأجرين لمنع التجاوزات.",
    to: "/messages/rental-chats",
    icon: MessageSquare,
  },
  {
    id: "platform-reviews",
    label: "آراء المنصة",
    title: "تقييمات وآراء الموقع",
    description: "مراجعة آراء وتقييمات العملاء حول تجربة استخدام منصة Yachty ومستوى الخدمة.",
    to: "/reviews/platform",
    Children: ReviewsPage,
    icon: Star,
  },
  {
    id: "rental-reviews",
    label: "تقييمات الإيجار",
    title: "تقييمات رحلات التأجير",
    description: "استعراض تقييمات المستأجرين لليخوت والملاك، وتقييم الملاك للعملاء بعد الرحلة.",
    to: "/reviews/rentals",
    icon: Award,
  },
  {
    id: "product-reviews",
    label: "تقييمات المتجر",
    title: "تقييمات منتجات الماركت بليس",
    description: "إدارة ومراجعة تقييمات المشترين على منتجات ومعدات ومستلزمات المتجر.",
    to: "/reviews/products",
    icon: MessageCircleCheck,
  },
  {
    id: "owner-reports",
    label: "إبلاغات الملاك",
    title: "شكاوى وإبلاغات المؤجرين",
    description: "متابعة بلاغات وشكاوى الملاك بخصوص التلفيات أو مخالفات المستأجرين أثناء التأجير.",
    to: "/reports/owners",
    icon: AlertTriangle,
  },
  {
    id: "terms-and-conditions",
    label: "الشروط والأحكام",
    title: "إدارة السياسات والشروط",
    description: "تحرير وتحديث سياسات الخصوصية، شروط التأجير، إخلاء المسؤولية، وحقوق المنصة.",
    to: "/cms/terms",
    Children: TermsConditionsPage,
    icon: FileText,
  },
  {
    id: "frequently-asked-questions",
    label: "الأسئلة الشائعة",
    title: "إدارة الأسئلة الشائعة",
    description: "إضافة وتعديل الأسئلة الأكثر تكراراً وإجاباتها لتسهيل وصول المستخدمين للمعلومات.",
    to: "/frequently-asked-questions",
    icon: HelpCircle,
    Children: FrequentlyAskedQuestionsPage,
  },
  {
    id: "commission-fees",
    label: "الرسوم والعمولات",
    title: "إعدادات الرسوم والعمولات",
    description: "التحكم في تحديد وتعديل نسب العمولات ورسوم العمليات على حجوزات التأجير والمبيعات.",
    to: "/finance/platform-fees",
    Children: PlatformFeesPage,
    icon: Percent,
    permission: "platform_fees",
  },
];
