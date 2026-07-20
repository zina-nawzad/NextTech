import { EditPageProps } from "@/type/table-type";
import AdminForm from "../../new/page";

export default async function EditAdminPage({ params }: EditPageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <div>
      <AdminForm id={id} key={id} />
    </div>
  );
}
