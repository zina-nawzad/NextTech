"use client";

import { useForm, Controller, useWatch, useFieldArray } from "react-hook-form";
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

import { createNewAdmin, updateAdmin } from "@/lib/firebase/admins/write";
import {
  mobileTabletDataSchema,
  MobileTabletFormValues,
} from "@/validation/schema";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldError } from "@/components/ui/field";
import { getAdmin } from "@/lib/firebase/admins/read_server";
import {
  CategoryAndBrand,
  MobileTabletFormProps,
  SubCategory,
} from "@/type/table-type";
import { useCategories } from "@/lib/firebase/categories/read";
import { useSubCategory } from "@/lib/firebase/sub-categories/read";
import { useBrands } from "@/lib/firebase/brands/read";
import {
  Display_Size,
  RAM_Capacity,
  Refresh_Rate,
  SIM_Card_Slots,
  Battery_Capacity,
} from "@/lib/helper";
import { DynamicImageManager } from "@/components/dynamic-Image";

const MobileTabletForm = ({ id }: MobileTabletFormProps) => {
  const t = useTranslations();
  const router = useRouter();
  const { data: categoriesData } = useCategories();
  const categories = categoriesData || [];
  const { data: subCategoriesData } = useSubCategory();
  const subCategory = subCategoriesData || [];
  const { data: brandsData } = useBrands();
  const brands = brandsData || [];

  const form = useForm<MobileTabletFormValues>({
    resolver: zodResolver(mobileTabletDataSchema),
    defaultValues: {
      enName: "",
      arName: "",
      kuName: "",
      categoryType: "",
      subCategoryType: "",
      brandType: "",
      displaySize: "",
      refreshRate: "",
      ramCapacity: "",
      simCardSlots: "",
      batteryCapacity: "",
      processor: "",
      internalStorageCapacity: "",
      frontCamera: "",
      rearCamera: "",
      images: [],
      colorsWithImages: [{ colorName: "", images: [] }],
    },
  });

  const {
    handleSubmit,
    control,
    reset,
    formState,
    setValue,
    formState: { isSubmitting },
  } = form;

  const SelectedCategoryType = useWatch({
    control,
    name: "categoryType",
  });

  const filterSubCategories = subCategory.filter(
    (sub: SubCategory) => sub.categoryType === SelectedCategoryType,
  );

  useEffect(() => {
    if (!id) return;

    const fetchData = async (adminId: string) => {
      try {
        const res = await getAdmin(adminId);

        if (!res) {
          toast.error(t("adminNotFound"));
          return;
        }

        reset({
          enName: res.enName || "",
          arName: res.arName || "",
          kuName: res.kuName || "",
          categoryType: res.categoryType || "",
          subCategoryType: res.subCategoryType || "",
          brandType: res.brandType || "",
          displaySize: res.displaySize || "",
          refreshRate: res.refreshRate || "",
          ramCapacity: res.ramCapacity || "",
          simCardSlots: res.simCardSlots || "",
          batteryCapacity: res.batteryCapacity || "",
          processor: res.processor || "",
          internalStorageCapacity: res.internalStorageCapacity || "",
          frontCamera: res.frontCamera || "",
          rearCamera: res.rearCamera || "",
          colorsWithImages: res.colorsWithImages || "",
        });
      } catch (error) {
        console.log(error);
        toast.error(t("failedToFetchAdminData"));
      }
    };

    fetchData(id);
  }, [id, reset, t]);

  const onSubmit = async (values: MobileTabletFormValues) => {
    const payload = {
      enName: values.enName,
      arName: values.arName,
      kuName: values.kuName,
      categoryType: values.categoryType,
      subCategoryType: values.subCategoryType,
      brandType: values.brandType,
      displaySize: values.displaySize,
      refreshRate: values.refreshRate,
      batteryCapacity: values.batteryCapacity,
      processor: values.processor,
      internalStorageCapacity: values.internalStorageCapacity,
      frontCamera: values.frontCamera,
      rearCamera: values.rearCamera,
    };

    try {
      if (id) {
        await updateAdmin({ id, data: payload, images: values.images });
        toast.success(t("adminUpdatedSuccessfully"));
      } else {
        await createNewAdmin({ data: payload, images: values.images });
        toast.success(t("adminCreatedSuccessfully"));
      }
      router.push("/admin/admins");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className=" p-6 rounded-xl space-y-8 border mx-auto">
      <Breadcrumbs
        items={[
          { label: "products", href: "/admin/admins" },
          { label: id ? "updateMobileTablet" : "createMobileTablet" },
        ]}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="border border-primary/25 rounded-xl p-4 space-y-4 bg-white">
          <h3 className="font-semibold text-sm text-primary tracking-wider">
            {t("categoryInformation")}
          </h3>
          <Controller
            control={control}
            name="images"
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <Label>{t("productPictures")}</Label>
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
                      onValueChange={(val) => {
                        field.onChange(val);
                        setValue("subCategoryType", "");
                      }}
                      autoHighlight
                    >
                      <ComboboxInput
                        placeholder={t("selectCategoryType")}
                        value={selectedCategory?.enName || ""}
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>
                          {t("noCategoryTypesFound")}
                        </ComboboxEmpty>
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
            <Controller
              name="subCategoryType"
              control={control}
              render={({ field, fieldState }) => {
                const selectedSubCategory = filterSubCategories.find(
                  (c: SubCategory) => c.id === field.value,
                );
                return (
                  <Field data-invalid={fieldState.invalid}>
                    <Label>{t("subCategoryType")}</Label>
                    <Combobox
                      items={filterSubCategories}
                      value={field.value}
                      onValueChange={field.onChange}
                      autoHighlight
                      disabled={!SelectedCategoryType}
                    >
                      <ComboboxInput
                        placeholder={
                          SelectedCategoryType
                            ? t("selectSubCategoryType")
                            : t("pleaseSelectCategoryFirst")
                        }
                        value={selectedSubCategory?.enName || ""}
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>
                          {t("noSubCategoryTypesFound")}
                        </ComboboxEmpty>
                        <ComboboxList>
                          {filterSubCategories.map((sub: SubCategory) => (
                            <ComboboxItem key={sub.id} value={sub.id}>
                              {sub.enName}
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
            <Controller
              name="brandType"
              control={control}
              render={({ field, fieldState }) => {
                const selectedBrand = brands.find(
                  (c: CategoryAndBrand) => c.id === field.value,
                );
                return (
                  <Field data-invalid={fieldState.invalid}>
                    <Label>{t("brandType")}</Label>

                    <Combobox
                      items={brands}
                      value={field.value}
                      onValueChange={(val) => {
                        field.onChange(val);
                      }}
                      autoHighlight
                    >
                      <ComboboxInput
                        placeholder={t("selectBrandType")}
                        value={selectedBrand?.enName || ""}
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>{t("noBrandTypesFound")}</ComboboxEmpty>
                        <ComboboxList>
                          {brands.map((cat: CategoryAndBrand) => (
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
          </div>
        </div>
        <div className="border border-primary/25 rounded-xl p-4 space-y-4 bg-white">
          <h3 className="font-semibold text-sm text-primary tracking-wider">
            {t("technicalSpecifications")}
          </h3>

          <div className="grid grid-cols-3 gap-4">
            <Controller
              name="displaySize"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("displaySize")}</Label>

                  <Combobox
                    items={Display_Size}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectDisplaySize")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noDisplaySizeFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(display) => (
                          <ComboboxItem
                            key={display.value}
                            value={t(display.labelKey)}
                          >
                            {t(display.labelKey)}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="refreshRate"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("refreshRate")}</Label>

                  <Combobox
                    items={Refresh_Rate}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectRefreshRate")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noRefreshRateFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(rate) => (
                          <ComboboxItem
                            key={rate.value}
                            value={t(rate.labelKey)}
                          >
                            {t(rate.labelKey)}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="ramCapacity"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("ramCapacity")}</Label>

                  <Combobox
                    items={RAM_Capacity}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectRamCapacity")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noRamCapacityFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(rate) => (
                          <ComboboxItem
                            key={rate.value}
                            value={t(rate.labelKey)}
                          >
                            {t(rate.labelKey)}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="simCardSlots"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("simCardSlots")}</Label>

                  <Combobox
                    items={SIM_Card_Slots}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectSimCardSlots")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noSimCardSlotsFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(rate) => (
                          <ComboboxItem
                            key={rate.value}
                            value={t(rate.labelKey)}
                          >
                            {t(rate.labelKey)}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="batteryCapacity"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("batteryCapacity")}</Label>

                  <Combobox
                    items={Battery_Capacity}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectBatteryCapacity")} />
                    <ComboboxContent>
                      <ComboboxEmpty>
                        {t("noBatteryCapacityFound")}
                      </ComboboxEmpty>
                      <ComboboxList>
                        {(battery) => (
                          <ComboboxItem
                            key={battery.value}
                            value={t(battery.labelKey)}
                          >
                            {t(battery.labelKey)}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={control}
              name="processor"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("processor")}</Label>
                  <Input {...field} placeholder={t("enterProcessor")} />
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
              name="internalStorageCapacity"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("internalStorageCapacity")}</Label>
                  <Input
                    {...field}
                    placeholder={t("enterInternalStorageCapacity")}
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
              control={control}
              name="frontCamera"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("frontCamera")}</Label>
                  <Input {...field} placeholder={t("enterFrontCamera")} />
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
              name="rearCamera"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("rearCamera")}</Label>
                  <Input {...field} placeholder={t("enterRearCamera")} />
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
        <div className="border border-primary/25 rounded-xl p-4 space-y-4 bg-white">
          <h3 className="font-semibold text-sm text-primary tracking-wider">
            {t("colorArray")}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <DynamicImageManager
              control={control}
              name="colorsWithImages"
              errors={formState.errors}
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
            t("updateMobileTablet")
          ) : (
            t("createMobileTablet")
          )}
        </Button>
      </form>
    </div>
  );
};

export default MobileTabletForm;
