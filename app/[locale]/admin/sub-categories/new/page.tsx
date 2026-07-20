"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import UploadMultipleImages from "@/components/file-upload-special-6";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { LoaderCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumb";

import {
  subCategoryDataSchema,
  subCategoryFormValues,
} from "@/validation/schema";
import { CategoryAndBrand, SubCategoryFormProps } from "@/type/table-type";
import { useCategories } from "@/lib/firebase/categories/read";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldError } from "@/components/ui/field";
import {
  createNewSubCategory,
  updateSubCategory,
} from "@/lib/firebase/sub-categories/write";
import { getSubCategory } from "@/lib/firebase/sub-categories/read_server";

const SubCategoryForm = ({ id }: SubCategoryFormProps) => {
  const t = useTranslations();
  const router = useRouter();
  const { data: categoriesData } = useCategories();
  const categories = categoriesData || [];

  const form = useForm<subCategoryFormValues>({
    resolver: zodResolver(subCategoryDataSchema),
    defaultValues: {
      categoryType: "",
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

    const fetchData = async (subCategoryId: string) => {
      try {
        const res = await getSubCategory(subCategoryId);

        if (!res) {
          toast.error(t("subCategoryNotFound"));
          return;
        }

        reset({
          categoryType: res.categoryType || "",
          enName: res.enName || "",
          arName: res.arName || "",
          kuName: res.kuName || "",
          images: res.images || [],
        });
      } catch (error) {
        console.log(error);
        toast.error(t("failedToFetchSubCategoryData"));
      }
    };

    fetchData(id);
  }, [id, reset, t]);

  const onSubmit = async (values: subCategoryFormValues) => {
    const payload = {
      enName: values.enName,
      arName: values.arName,
      kuName: values.kuName,
      categoryType: values.categoryType,
    };

    try {
      if (id) {
        await updateSubCategory({ id, data: payload, images: values.images });
        toast.success(t("subCategoryUpdatedSuccessfully"));
      } else {
        await createNewSubCategory({ data: payload, images: values.images });
        toast.success(t("subCategoryCreatedSuccessfully"));
      }
      router.push("/admin/sub-categories");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className=" p-6 space-y-8 mx-auto">
      <Breadcrumbs
        items={[
          { label: "subCategories", href: "/sub-categories/subcategories" },
          { label: id ? "updateSubCategory" : "createSubCategory" },
        ]}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="border rounded-xl p-4 space-y-4 bg-white">
          <Controller
            control={control}
            name="images"
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <Label>{t("subCategoryImage")}</Label>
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
          <Controller
            name="categoryType"
            control={control}
            render={({ field, fieldState }) => {
              const selectedCategory = categories.find(
                (c: CategoryAndBrand) => c.id === field.value,
              );
              return (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("categoryType")}</Label>

                  <Combobox
                    items={categories}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput
                      placeholder={t("selectCategoryType")}
                      value={selectedCategory?.enName || ""}
                    />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noCategoryTypesFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {categories.map((cat: CategoryAndBrand) => (
                          <ComboboxItem key={cat.id} value={cat.id}>
                            {cat.enName}
                          </ComboboxItem>
                        ))}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              );
            }}
          />
          <div className="grid grid-cols-3 gap-4">
            <Controller
              control={control}
              name="enName"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("englishName")}</Label>
                  <Input {...field} placeholder={t("enterEnglishName")} />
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
                <div className="space-y-2">
                  <Label>{t("arabicName")}</Label>
                  <Input {...field} placeholder={t("enterArabicName")} />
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
                <div className="space-y-2">
                  <Label>{t("kurdishName")}</Label>
                  <Input {...field} placeholder={t("enterKurdishName")} />
                  {fieldState.error && (
                    <p className="text-sm text-red-500">
                      {fieldState.error.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <LoaderCircle className="mr-2 h-5 w-5 animate-spin" />
              {id ? t("updating") : t("creating")}
            </>
          ) : id ? (
            t("updateSubCategory")
          ) : (
            t("createSubCategory")
          )}
        </Button>
      </form>
    </div>
  );
};

export default SubCategoryForm;
