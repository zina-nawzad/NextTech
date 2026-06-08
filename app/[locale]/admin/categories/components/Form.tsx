"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import UploadMultipleImages from "@/components/file-upload-special-6";
import {
  createNewCategory,
  updateCategory,
} from "@/lib/firebase/categories/write";
import { categoryDataSchema, categoryFormValues } from "@/validation/schema";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getCategory } from "@/lib/firebase/categories/read_server";
import { useTranslations } from "next-intl";
import { LoaderCircle } from "lucide-react";

interface CategoryFormProps {
  id?: string;
}

const CategoryForm = ({ id }: CategoryFormProps) => {
  const t = useTranslations();
  const router = useRouter();

  const form = useForm<categoryFormValues>({
    resolver: zodResolver(categoryDataSchema),
    defaultValues: {
      enName: "",
      arName: "",
      kuName: "",
      images: [],
    },
  });

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = form;

  useEffect(() => {
    if (!id) return;

    const fetchData = async (categoryId: string) => {
      try {
        const res = await getCategory(categoryId);

        if (!res) {
          toast.error(t("categoryNotFound"));
          return;
        }

        reset({
          enName: res.enName || "",
          arName: res.arName || "",
          kuName: res.kuName || "",
          images: res.images || [],
        });
      } catch (error) {
        console.error(error);
        toast.error(t("failedToFetchCategoryData"));
      }
    };

    fetchData(id);
  }, [id, reset]);

  const onSubmit = async (values: categoryFormValues) => {
    try {
      if (id) {
        await updateCategory({
          id,
          data: {
            enName: values.enName,
            arName: values.arName,
            kuName: values.kuName,
          },
          images: values.images,
        });

        toast.success(t("categoryUpdatedSuccessfully"));
        router.push("/admin/categories");
      } else {
        await createNewCategory({
          data: {
            enName: values.enName,
            arName: values.arName,
            kuName: values.kuName,
          },
          images: values.images,
        });

        toast.success(t("categoryCreatedSuccessfully"));
        router.push("/admin/categories");
      }

      if (!id) {
        reset({ enName: "", arName: "", kuName: "", images: [] });
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 m-6 space-y-5">
      <h1 className="text-lg font-semibold">
        {id ? t("update") : "create"} {t("category")}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          control={control}
          name="images"
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <Label>{t("images")}</Label>
              <UploadMultipleImages
                value={field.value as File[]}
                onChange={field.onChange}
                maxFiles={1}
              />
              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />

        <div className="flex items-center justify-between gap-5">
          <Controller
            control={control}
            name="enName"
            render={({ field, fieldState }) => (
              <div className="flex-1 space-y-2">
                <Label>{t("englishName")}</Label>
                <Input {...field} placeholder={t("categoryNameByEnglish")} />
                {fieldState.error && (
                  <p className="text-sm text-red-500">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            control={control}
            name="arName"
            render={({ field, fieldState }) => (
              <div className="flex-1 space-y-2">
                <Label>{t("arabicName")}</Label>
                <Input {...field} placeholder={t("categoryNameByArabic")} />
                {fieldState.error && (
                  <p className="text-sm text-red-500">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            control={control}
            name="kuName"
            render={({ field, fieldState }) => (
              <div className="flex-1 space-y-2">
                <Label>{t("kurdishName")}</Label>
                <Input {...field} placeholder={t("categoryNameByKurdish")} />
                {fieldState.error && (
                  <p className="text-sm text-red-500">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          />
        </div>

        <Button type="submit" className="w-full my-4" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              {id ? t("updating") : t("creating")}
            </>
          ) : id ? (
            t("update")
          ) : (
            t("create")
          )}
        </Button>
      </form>
    </div>
  );
};

export default CategoryForm;
