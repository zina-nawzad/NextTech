"use client";

import {
  useFieldArray,
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  ArrayPath,
  Path,
} from "react-hook-form";
import { useTranslations } from "next-intl";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import UploadMultipleImages from "@/components/file-upload-special-6";

export interface ColorImageItem {
  colorName: string;
  images: File[];
}

interface DynamicImageManagerProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: ArrayPath<TFieldValues>;
  errors?: FieldErrors<TFieldValues>;
}

export function DynamicImageManager<TFieldValues extends FieldValues>({
  control,
  name,
}: DynamicImageManagerProps<TFieldValues>) {
  const t = useTranslations();

  const { fields, append, remove } = useFieldArray<TFieldValues>({
    control,
    name,
  });

  return (
    <div>
      <div className="space-y-6">
        {fields.map((item, index) => (
          <div key={item.id} className="space-y-4">
            <div className="flex items-end justify-between w-full gap-4">
              <Controller
                control={control}
                name={`${name}.${index}.colorName` as Path<TFieldValues>}
                render={({ field, fieldState }) => (
                  <div className="space-y-2 flex-1">
                    <Label className="font-medium text-slate-700">
                      {t("color")} {index + 1}
                    </Label>
                    <Input
                      {...field}
                      value={(field.value as string) || ""}
                      placeholder={t("enterColorName")}
                      className="bg-white"
                    />
                    {fieldState.error && (
                      <p className="text-sm text-red-500">
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
              {fields.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  onClick={() => remove(index)}
                  className="w-auto px-3 gap-2"
                >
                  {t("deleteColor")}
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            <Controller
              control={control}
              name={`${name}.${index}.images` as Path<TFieldValues>}
              render={({ field, fieldState }) => (
                <div className="space-y-2">
                  <div>
                    <UploadMultipleImages
                      value={(field.value as File[]) || []}
                      onChange={field.onChange}
                      maxFiles={6}
                    />
                  </div>
                  {fieldState.error && (
                    <p className="text-sm text-red-500">
                      {fieldState.error.message}
                    </p>
                  )}
                </div>
              )}
            />
          </div>
        ))}

        <Button
          type="button"
          variant="dot"
          onClick={() =>
            append({ colorName: "", images: [] } as Parameters<
              typeof append
            >[0])
          }
          className="w-full"
        >
          <Plus className="h-4 w-4" />
          {t("addColor")}
        </Button>
      </div>
    </div>
  );
}
