import { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { FilterFn, Row } from "@tanstack/react-table";
import { useState } from "react";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Papa from "papaparse";
import { ExportConfig, UseTableActionsOptions } from "@/type/table-type";

export const localizedSearchFilter = <
  TData extends {
    enName?: string;
    arName?: string;
    kuName?: string;
    id?: string;
  },
>(): FilterFn<TData> => {
  return (row, filterValue) => {
    const value = String(filterValue).toLowerCase().trim();
    if (!value) return true;

    const { enName, arName, kuName, id } = row.original;

    return (
      (enName?.toLowerCase().includes(value) ?? false) ||
      (arName?.toLowerCase().includes(value) ?? false) ||
      (kuName?.toLowerCase().includes(value) ?? false) ||
      (id?.toLowerCase().includes(value) ?? false)
    );
  };
};

export function useTableActions<TData extends { id: string }>({
  table,
  deleteAction,
  setColumnOrder,
  t,
}: UseTableActionsOptions<TData>) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (row: Row<TData>) => {
    const item = row.original;
    try {
      setIsDeleting(true);
      row.toggleSelected(false);
      await deleteAction({ id: item?.id });
      toast.success(t("itemDeletedSuccessfully"));
    } catch {
      toast.error(t("failedToDeleteItem"));
      row.toggleSelected(true);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSelectedRowsDelete = async () => {
    const selectedRows = table.getSelectedRowModel().rows;
    try {
      setIsDeleting(true);
      await Promise.all(
        selectedRows.map((row) => deleteAction({ id: row.original.id })),
      );
      toast.success(t("selectedItemsDeletedSuccessfully"));
      table.resetRowSelection();
    } catch {
      toast.error(t("failedToDeleteSelectedItems"));
    }

    setIsDeleting(false);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder((prevColumns) => {
        const oldIndex = prevColumns.indexOf(active.id as string);
        const newIndex = prevColumns.indexOf(over.id as string);
        return arrayMove(prevColumns, oldIndex, newIndex);
      });
    }
  };

  return { isDeleting, handleDelete, handleSelectedRowsDelete, handleDragEnd };
}

function getExportData<TData>(
  { table, mapRowData }: Pick<ExportConfig<TData>, "table" | "mapRowData">,
  isCSV: boolean,
) {
  const selectedRows = table.getSelectedRowModel().rows;
  const rowsToExport =
    selectedRows.length > 0 ? selectedRows : table.getFilteredRowModel().rows;
  return rowsToExport.map(({ original }) => mapRowData(original, isCSV));
}

export function downloadTableAsCSV<TData>(config: ExportConfig<TData>) {
  const data = getExportData(config, true);
  if (!data.length) return toast.error(config.t("noDataToExport"));
  const csv = Papa.unparse(data);
  const blob = new Blob(
    [new Uint8Array([0xef, 0xbb, 0xbf]), new TextEncoder().encode(csv)],
    { type: "text/csv;charset=utf-8;" },
  );
  saveAs(blob, `${config.filename}.csv`);
}

export function downloadTableAsExcel<TData>(config: ExportConfig<TData>) {
  const data = getExportData(config, false);
  if (!data.length) return toast.error(config.t("noDataToExport"));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });

  saveAs(
    new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
    `${config.filename}.xlsx`,
  );
}
