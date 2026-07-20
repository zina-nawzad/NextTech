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
import {
  categoryAndBrandDataSchema,
  categoryAndBrandFormValues,
} from "@/validation/schema";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { getCategory } from "@/lib/firebase/categories/read_server";
import { useTranslations } from "next-intl";
import { LoaderCircle } from "lucide-react";
import { CategoriesAndBrandsFormProps } from "@/type/table-type";
import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { getBrand } from "@/lib/firebase/brands/read_server";
import { createNewBrand, updateBrand } from "@/lib/firebase/brands/write";

const CategoryBrandForm = ({ id, type }: CategoriesAndBrandsFormProps) => {
  const t = useTranslations();
  const router = useRouter();
  const isBrand = type === "brands";

  const config = useMemo(
    () => ({
      fetcher: isBrand ? getBrand : getCategory,
      createAction: isBrand ? createNewBrand : createNewCategory,
      updateAction: isBrand ? updateBrand : updateCategory,
      redirectPath: isBrand ? "/admin/brands" : "/admin/categories",
      listLabel: isBrand ? "brandsList" : "categoriesList",
      updateLabel: isBrand ? "updateBrand" : "updateCategory",
      createLabel: isBrand ? "createBrand" : "createCategory",
      notFoundKey: isBrand ? "brandNotFound" : "categoryNotFound",
      nameByEnglishKey: isBrand
        ? "brandNameByEnglish"
        : "categoryNameByEnglish",
      nameByArabicKey: isBrand ? "brandNameByArabic" : "categoryNameByArabic",
      nameByKurdishKey: isBrand
        ? "brandNameByKurdish"
        : "categoryNameByKurdish",

      failedFetchKey: isBrand
        ? "failedToFetchBrandData"
        : "failedToFetchCategoryData",
      successCreatedKey: isBrand
        ? "brandCreatedSuccessfully"
        : "categoryCreatedSuccessfully",
      successUpdatedKey: isBrand
        ? "brandUpdatedSuccessfully"
        : "categoryUpdatedSuccessfully",
    }),
    [isBrand],
  );

  const form = useForm<categoryAndBrandFormValues>({
    resolver: zodResolver(categoryAndBrandDataSchema),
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

    const fetchData = async (itemId: string) => {
      try {
        const res = await config.fetcher(itemId);

        if (!res) {
          toast.error(t(config.notFoundKey));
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
        toast.error(t(config.failedFetchKey));
      }
    };

    fetchData(id);
  }, [id, reset, config, t]);

  const onSubmit = async (values: categoryAndBrandFormValues) => {
    try {
      if (id) {
        await config.updateAction({
          id,
          data: {
            enName: values.enName,
            arName: values.arName,
            kuName: values.kuName,
          },
          images: values.images,
        });

        toast.success(t(config.successUpdatedKey));
        router.push(config.redirectPath);
      } else {
        await config.createAction({
          data: {
            enName: values.enName,
            arName: values.arName,
            kuName: values.kuName,
          },
          images: values.images,
        });

        toast.success(t(config.successCreatedKey));
        router.push(config.redirectPath);
      }

      if (!id) {
        reset({ enName: "", arName: "", kuName: "", images: [] });
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className="bg-white  rounded-xl space-y-12">
      <Breadcrumbs
        items={[
          { label: config.listLabel, href: config.redirectPath },
          { label: id ? config.updateLabel : config.createLabel },
        ]}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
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
                <Input {...field} placeholder={t(config.nameByEnglishKey)} />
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
                <Input {...field} placeholder={t(config.nameByArabicKey)} />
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
                <Input {...field} placeholder={t(config.nameByKurdishKey)} />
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

export default CategoryBrandForm;
