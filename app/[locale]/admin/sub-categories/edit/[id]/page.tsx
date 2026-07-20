import { EditPageProps } from "@/type/table-type";
import SubCategoryForm from "../../new/page";

export default async function EditSubCategoryPage({ params }: EditPageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <div>
      <SubCategoryForm id={id} key={id} />
    </div>
  );
}
