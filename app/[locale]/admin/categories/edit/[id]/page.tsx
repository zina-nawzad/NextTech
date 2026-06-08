import CategoryForm from "../../components/Form";

interface EditCategoryPageProps {
  params: Promise<{ id: string }> | { id: string }; // Compatible with Next.js 14/15/16 variations
}

export default async function EditCategoryPage({
  params,
}: EditCategoryPageProps) {
  // Resolve params if async (standard in modern Next.js versions)
  const resolvedParams = await params;
  const id = resolvedParams.id;

  return (
    <div className="container mx-auto py-6">
      <CategoryForm id={id} />
    </div>
  );
}
