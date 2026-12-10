import { Building2, Mail, MapPin, Phone, User } from "lucide-react";
import { roleValue, statusValue } from "@/features/customers/data/tableData";
import { getBoatSaleOwnerName, type BoatSaleOwner } from "../../../types";
import { BoatSaleInfoRow } from "../../molecules/BoatSaleInfoRow";
import { BoatSaleSectionCard } from "../../molecules/BoatSaleSectionCard";

type BoatSaleOwnerSectionProps = {
  owner?: BoatSaleOwner | null;
};

export function BoatSaleOwnerSection({ owner }: BoatSaleOwnerSectionProps) {
  if (!owner) return null;

  const isCompany = owner.role === "company" && owner.company;
  const address = isCompany
    ? owner.company?.address
    : owner.profile?.address;

  return (
    <BoatSaleSectionCard
      title={isCompany ? "بيانات الشركة البائعة" : "بيانات المالك / البائع"}
      icon={isCompany ? Building2 : User}
    >
      <div className="flex flex-col">
        <BoatSaleInfoRow
          title="نوع الحساب"
          value={roleValue[owner.role] || owner.role}
        />
        <BoatSaleInfoRow
          title={isCompany ? "اسم الشركة" : "الاسم الكامل"}
          value={getBoatSaleOwnerName(owner)}
        />
        {isCompany && owner.company?.registration_number && (
          <BoatSaleInfoRow
            title="رقم التسجيل"
            value={owner.company.registration_number}
          />
        )}
        <BoatSaleInfoRow
          title="البريد الإلكتروني"
          value={<span dir="ltr">{owner.email}</span>}
          icon={<Mail className="size-3.5" />}
        />
        <BoatSaleInfoRow
          title="رقم الهاتف"
          value={<span dir="ltr">{owner.phone || "غير متوفر"}</span>}
          icon={<Phone className="size-3.5" />}
        />
        <BoatSaleInfoRow
          title="العنوان"
          value={address || "—"}
          icon={<MapPin className="size-3.5" />}
        />
        <BoatSaleInfoRow
          title="حالة الحساب"
          value={statusValue[owner.status] || owner.status}
        />
      </div>
    </BoatSaleSectionCard>
  );
}
