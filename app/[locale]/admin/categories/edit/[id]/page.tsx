import { EditPageProps } from "@/type/table-type";
import CategoryBrandForm from "../../../components/CategoryBrandForm";

export default async function EditCategoryPage({ params }: EditPageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <div className="flex-1 bg-white min-h-screen p-6 rounded-xl m-4 space-y-6">
      <CategoryBrandForm type="categories" id={id} />
    </div>
  );
}
