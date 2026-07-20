"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Trash2Icon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { TableDeleteDialogProps } from "@/type/table-type";

export function TableDeleteDialog({
  trigger,
  title,
  onConfirm,
  disabled,
  itemName,
  itemImage,
  batchCount,
}: TableDeleteDialogProps) {
  const t = useTranslations();

  return (
    <AlertDialog>
      <AlertDialogTrigger
        asChild
        className="text-red-600 hover:bg-transparent! hover:text-red-600! cursor-pointer"
      >
        {trigger}
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-md rounded-xl font-sans">
        <AlertDialogHeader className="flex flex-col items-center text-center pt-2">
          {itemImage && (
            <div className="relative w-16 h-16 mb-4 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
              <Image
                src={itemImage}
                alt={itemName || "Item asset"}
                fill
                className="object-cover"
              />
            </div>
          )}

          {!itemImage && (
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Trash2Icon className="h-6 w-6" />
            </div>
          )}

          <AlertDialogTitle className="text-xl font-semibold text-gray-900">
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm text-gray-500 mt-1">
            {batchCount && batchCount > 0 ? (
              <>
                {t("confirmBatchDeleteText")}{" "}
                <span className="font-bold text-red-600">
                  {batchCount} {t("selectedItems")}
                </span>
              </>
            ) : (
              <>
                {t("AreYouSureYouWantToDelete")}{" "}
                <span className="text-red-600 font-semibold">{itemName}</span>
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="gap-2 sm:space-x-0 mt-4">
          <AlertDialogCancel variant="outline" className="flex-1">
            {t("cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            className="flex-1 bg-red-600! text-red-50!"
            disabled={disabled}
            onClick={onConfirm}
          >
            {t("delete")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
