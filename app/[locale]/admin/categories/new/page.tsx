import CategoryBrandForm from "../../components/CategoryBrandForm";
interface PageProps {
  params: {
    id?: string;
  };
}

export default function NewCategoryPage({ params }: PageProps) {
  return (
    <div className="flex-1 bg-white min-h-screen p-6 rounded-xl m-4 space-y-6">
      <CategoryBrandForm type="categories" id={params?.id} />
    </div>
  );
}
