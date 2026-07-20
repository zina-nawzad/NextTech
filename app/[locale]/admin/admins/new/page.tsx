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
  ADMIN_ROLES,
  ACCOUNT_STATUSES,
  DEPARTMENTS,
  JOB_TITLES,
  countries,
} from "@/lib/helper";
import { createNewAdmin, updateAdmin } from "@/lib/firebase/admins/write";
import { adminUserFormSchema, AdminUserFormValues } from "@/validation/schema";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Calendar } from "@/components/ui/calendar";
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
import { GenderToggle } from "@/components/GenderToggle";
import { AdminFormProps } from "@/type/table-type";

const AdminForm = ({ id }: AdminFormProps) => {
  const t = useTranslations();
  const router = useRouter();
  const maxBirthDate = new Date();
  maxBirthDate.setFullYear(maxBirthDate.getFullYear() - 18);
  const minBirthDate = new Date();
  minBirthDate.setFullYear(minBirthDate.getFullYear() - 100);

  const form = useForm<AdminUserFormValues>({
    resolver: zodResolver(adminUserFormSchema),
    defaultValues: {
      enName: "",
      arName: "",
      kuName: "",
      email: "",
      gender: "male",
      phoneNum: "",
      role: "",
      status: "",
      dateOfBirth: "",
      nationalId: "",
      country: "",
      state: "",
      city: "",
      homeAddress: "",
      jobTitle: "",
      department: "",
      images: [],
    },
  });

  const selectedCountry = form.watch("country");
  const selectedState = form.watch("state");

  const getStates = () => {
    const country = countries.find((c) => c.value === selectedCountry);
    return country?.states || [];
  };

  const getCities = () => {
    const country = countries.find((c) => c.value === selectedCountry);
    const state = country?.states.find((s) => s.value === selectedState);
    return state?.cities || [];
  };

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = form;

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
          dateOfBirth: res.dateOfBirth || "",
          nationalId: res.nationalId || "",
          country: res.country || "",
          state: res.state || "",
          city: res.city || "",
          homeAddress: res.homeAddress || "",
          gender: res.gender || "",
          email: res.email || "",
          phoneNum: res.phoneNum || "",
          images: res.images || [],
          jobTitle: res.jobTitle || "",
          department: res.department || "",
          role: res.role || "",
          status: res.status || "",
        });
      } catch (error) {
        toast.error(t("failedToFetchAdminData"));
      }
    };

    fetchData(id);
  }, [id, reset, t]);

  const onSubmit = async (values: AdminUserFormValues) => {
    const payload = {
      enName: values.enName,
      arName: values.arName,
      kuName: values.kuName,
      status: values.status,
      email: values.email,
      phoneNum: values.phoneNum,
      dateOfBirth: values.dateOfBirth,
      nationalId: values.nationalId,
      country: values.country,
      state: values.state,
      city: values.city,
      homeAddress: values.homeAddress,
      jobTitle: values.jobTitle,
      department: values.department,
      role: values.role,
      gender: values.gender,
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
          { label: "adminUsers", href: "/admin/admins" },
          { label: id ? "updateAdmin" : "createAdmin" },
        ]}
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="border rounded-xl p-4 space-y-4 bg-white">
          <h3 className="font-semibold text-sm text-primary tracking-wider">
            {t("personalInformation")}
          </h3>
          <Controller
            control={control}
            name="images"
            render={({ field, fieldState }) => (
              <div className="space-y-2">
                <Label>{t("profilePicture")}</Label>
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
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("email")}</Label>
                  <Input
                    {...field}
                    type="email"
                    placeholder="name@example.com"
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
              name="phoneNum"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("phoneNumber")}</Label>
                  <Input {...field} placeholder="+964 75. ..." />
                  {fieldState.error && (
                    <p className="text-sm text-red-500">
                      {fieldState.error.message}
                    </p>
                  )}
                </div>
              )}
            />
            <Controller
              name="gender"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("gender")}</Label>

                  <GenderToggle value={field.value} onChange={field.onChange} />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </div>

        <div className="border rounded-xl p-4 space-y-4 bg-white">
          <h3 className="font-semibold text-sm text-primary tracking-wider">
            {t("personalDemographics")}
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <Controller
              name="country"
              control={form.control}
              render={({ field, fieldState }) => {
                const selectedCountryObj = countries.find(
                  (c) => c.value === field.value,
                );
                return (
                  <Field data-invalid={fieldState.invalid}>
                    <Label>{t("country")}</Label>
                    <Combobox
                      items={countries}
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue("state", "");
                        form.setValue("city", "");
                      }}
                      autoHighlight
                    >
                      <ComboboxInput
                        placeholder={t("selectCountry")}
                        value={
                          selectedCountryObj ? t(selectedCountryObj.label) : ""
                        }
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>{t("noCountriesFound")}</ComboboxEmpty>
                        <ComboboxList>
                          {(country) => (
                            <ComboboxItem
                              key={country.value}
                              value={country.value}
                            >
                              {t(country.label)}
                            </ComboboxItem>
                          )}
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
              name="state"
              control={form.control}
              render={({ field, fieldState }) => {
                const currentStates = getStates();
                const selectedStateObj = currentStates.find(
                  (s) => s.value === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <Label>{t("state")}</Label>

                    <Combobox
                      items={currentStates}
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue("city", "");
                      }}
                      autoHighlight
                      disabled={!selectedCountry}
                    >
                      <ComboboxInput
                        placeholder={
                          selectedCountry
                            ? t("selectState")
                            : t("selectCountryFirst")
                        }
                        value={
                          selectedStateObj ? t(selectedStateObj.label) : ""
                        }
                      />

                      <ComboboxContent>
                        <ComboboxEmpty>{t("noStatesFound")}</ComboboxEmpty>

                        <ComboboxList>
                          {(state) => (
                            <ComboboxItem key={state.value} value={state.value}>
                              {t(state.label)}
                            </ComboboxItem>
                          )}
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
              name="city"
              control={form.control}
              render={({ field, fieldState }) => {
                const currentCities = getCities();
                const selectedCityObj = currentCities.find(
                  (c) => c.value === field.value,
                );

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <Label>City</Label>

                    <Combobox
                      items={currentCities}
                      value={field.value}
                      onValueChange={field.onChange}
                      autoHighlight
                      disabled={!selectedState}
                    >
                      <ComboboxInput
                        placeholder={
                          selectedState
                            ? t("selectCity")
                            : t("selectStateFirst")
                        }
                        value={selectedCityObj ? t(selectedCityObj.label) : ""}
                      />

                      <ComboboxContent>
                        <ComboboxEmpty>{t("noCitiesFound")}</ComboboxEmpty>

                        <ComboboxList>
                          {(city) => (
                            <ComboboxItem key={city.value} value={city.value}>
                              {t(city.label)}
                            </ComboboxItem>
                          )}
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
              control={control}
              name="homeAddress"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("homeAddress")}</Label>
                  <Input {...field} placeholder={t("addressDetails")} />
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
              name="nationalId"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("nationalIdOrPassport")}</Label>
                  <Input {...field} placeholder="NID-XXXXXX" />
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
              name="dateOfBirth"
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <Label>{t("dateOfBirth")}</Label>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Input
                        type="text"
                        readOnly
                        placeholder={t("selectDateOfBirth")}
                        value={field.value || ""}
                        className={`w-full text-start font-normal cursor-pointer ${
                          field.value ? "text-primary/80!" : ""
                        }`}
                      />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="start" className="p-0 w-auto">
                      <Calendar
                        mode="single"
                        selected={
                          field.value ? new Date(field.value) : undefined
                        }
                        onSelect={(date) => {
                          field.onChange(
                            date ? date.toISOString().split("T")[0] : "",
                          );
                        }}
                        disabled={(date) => date > maxBirthDate}
                        captionLayout="dropdown"
                        startMonth={minBirthDate}
                        endMonth={maxBirthDate}
                        className="rounded-lg border"
                      />
                    </DropdownMenuContent>
                  </DropdownMenu>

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

        <div className="border rounded-xl p-4 space-y-4 bg-white">
          <h3 className="font-semibold text-sm text-primary tracking-wider">
            {t("employmentAndPermissions")}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <Controller
              name="department"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("department")}</Label>

                  <Combobox
                    items={DEPARTMENTS}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectDepartment")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noDepartmentsFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(dept) => (
                          <ComboboxItem
                            key={dept.value}
                            value={t(dept.labelKey)}
                          >
                            {t(dept.labelKey)}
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
              name="jobTitle"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("jobTitle")}</Label>

                  <Combobox
                    items={JOB_TITLES}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectJobTitle")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noJobTitlesFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(dept) => (
                          <ComboboxItem
                            key={dept.value}
                            value={t(dept.labelKey)}
                          >
                            {t(dept.labelKey)}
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
              name="role"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("systemRole")}</Label>

                  <Combobox
                    items={ADMIN_ROLES}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectSystemRole")} />
                    <ComboboxContent>
                      <ComboboxEmpty>{t("noSystemRolesFound")}</ComboboxEmpty>
                      <ComboboxList>
                        {(dept) => (
                          <ComboboxItem
                            key={dept.value}
                            value={t(dept.labelKey)}
                          >
                            {t(dept.labelKey)}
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
              name="status"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Label>{t("selectAccountStatus")}</Label>

                  <Combobox
                    items={ACCOUNT_STATUSES}
                    value={field.value}
                    onValueChange={field.onChange}
                    autoHighlight
                  >
                    <ComboboxInput placeholder={t("selectAccountStatus")} />
                    <ComboboxContent>
                      <ComboboxEmpty>
                        {t("noAccountStatusesFound")}
                      </ComboboxEmpty>
                      <ComboboxList>
                        {(dept) => (
                          <ComboboxItem
                            key={dept.value}
                            value={t(dept.labelKey)}
                          >
                            {t(dept.labelKey)}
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
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <>
              <LoaderCircle className="mr-2 h-5 w-5 animate-spin" />
              {id ? t("updating") : t("creating")}
            </>
          ) : id ? (
            t("updateAdminProfile")
          ) : (
            t("createAndSendInvitation")
          )}
        </Button>
      </form>
    </div>
  );
};

export default AdminForm;
