import { ViewPageProps } from "@/type/table-type";
import { isValid, format } from "date-fns";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { getSubCategory } from "@/lib/firebase/sub-categories/read_server";
import { getCategory } from "@/lib/firebase/categories/read_server";

const View = async ({ params }: ViewPageProps) => {
  const t = await getTranslations();
  const { id } = await params;
  if (!id) notFound();

  const subCategoryData = await getSubCategory(id);
  if (!subCategoryData) notFound();

  let categoryName = "_";
  if (subCategoryData.categoryType) {
    const categoryType = await getCategory(subCategoryData.categoryType);
    if (categoryType) {
      categoryName = categoryType?.enName;
    }
  }

  const createdAt = subCategoryData.createdAt?.toDate()
    ? subCategoryData.createdAt.toDate().getTime()
    : typeof subCategoryData.createdAt === "string"
      ? new Date(subCategoryData.createdAt).getTime()
      : null;

  const dateObj = createdAt ? new Date(createdAt) : null;
  const formattedDate =
    dateObj && isValid(dateObj) ? format(dateObj, "MMMM d, yyyy") : "_";

  const viewDetails = [
    { label: "ID", value: id },
    { label: `${t("date")}`, value: formattedDate },
    {
      label: `${t("categoryType")}`,
      value: categoryName,
    },
    { label: `${t("englishName")}`, value: subCategoryData.enName || "-" },
    { label: `${t("arabicName")}`, value: subCategoryData.arName || "-" },
    { label: `${t("kurdishName")}`, value: subCategoryData.kuName || "-" },
  ];

  return (
    <div className="flex-1 bg-white min-h-screen p-6 rounded-xl m-4 space-y-12">
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            { label: "subCategoriesList", href: "/admin/sub-categories" },
            { label: "view" },
          ]}
        />
        <Link href={`/admin/sub-categories/edit/${id}`}>
          <Button>
            <Pencil className="h-3! w-3!" /> {t("edit")}
          </Button>
        </Link>
      </div>

      <div className="flex items-start justify-start gap-6 ">
        <Image
          src={subCategoryData.images?.[0]}
          alt={subCategoryData.enName || "category"}
          height={400}
          width={400}
          className="relative object-cover rounded-xl"
          priority
        />

        <div className="flex flex-col items-start space-y-4">
          {viewDetails.map((details, idx) => (
            <div className="flex items-center gap-2 text-sm" key={idx}>
              <span className="text-gray-800 w-36 shrink-0 font-medium">
                {details.label}:
              </span>
              <span className="text-gray-800">{details.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default View;
