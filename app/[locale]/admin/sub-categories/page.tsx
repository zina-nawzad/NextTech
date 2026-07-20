"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  createColumnHelper,
} from "@tanstack/react-table";
import { Plus, Sheet, StickyNotes, MoreHorizontal, Trash2 } from "lucide-react";
import { format, formatDistanceToNow, isThisMonth, isValid } from "date-fns";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Breadcrumbs } from "@/components/ui/breadcrumb";

import { GenericDataTable } from "@/components/table/generic-data-table";
import { useGenericTable } from "@/hooks/use-generic-table";
import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { TableSearchInput } from "@/components/table/table-search-input";
import { TableDateRangeFilter } from "@/components/table/table-date-range-filter";
import { DataTableViewOptions } from "@/components/table/column-toggle";
import {
  localizedSearchFilter,
  downloadTableAsCSV,
  downloadTableAsExcel,
  useTableActions,
} from "@/components/table/helper-table";

import { useSubCategory } from "@/lib/firebase/sub-categories/read";
import { deleteSubCategory } from "@/lib/firebase/sub-categories/write";

import { TableDeleteDialog } from "@/components/table/table-delete-dialog";
import { SubCategory } from "@/type/table-type";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DashboardStatsCards } from "@/components/dashboard-stats-cards";
import { useCategories } from "@/lib/firebase/categories/read";

const columnHelper = createColumnHelper<SubCategory>();

const SubCategoryListView = () => {
  const t = useTranslations();
  const router = useRouter();
  const { data: categoriesData } = useCategories();

  const { data: serverData, error } = useSubCategory();

  const initialColumns = [
    "select",
    "number",
    "id",
    "categoryType",
    "enName",
    "arName",
    "kuName",
    "createdAt",
    "image",
    "actions",
  ];

  const tableState = useGenericTable({ initialColumns });
  const safeData: SubCategory[] = Array.isArray(serverData) ? serverData : [];
  const totalSubCategories = safeData.length;

  const itemsAddedThisMonth = safeData.filter((item) => {
    if (!item?.createdAt) return false;
    const dateObj =
      typeof item.createdAt === "object" && "toDate" in item.createdAt
        ? item.createdAt.toDate()
        : new Date(item.createdAt);
    return isValid(dateObj) && isThisMonth(dateObj);
  }).length;

  const columns = [
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(v) => row.toggleSelected(!!v)}
        />
      ),
    }),
    columnHelper.display({
      id: "number",
      header: t("number"),
      cell: ({ row }) => row.index + 1,
    }),
    columnHelper.accessor("id", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="ID" />
      ),
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor(
      (row) => {
        if (!row.categoryType || !Array.isArray(categoriesData)) return "-";
        const matchingCategory = categoriesData.find(
          (cat: {
            id: string;
            enName: string;
            arName: string;
            kuName: string;
          }) => cat.id === row.categoryType,
        );
        return matchingCategory?.enName || "-";
      },
      {
        id: "categoryType",
        header: ({ column }) => (
          <DataTableColumnHeader column={column} title={t("categoryType")} />
        ),
        cell: (info) => info.getValue(),
      },
    ),
    columnHelper.accessor("enName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("englishName")} />
      ),
    }),
    columnHelper.accessor("arName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("arabicName")} />
      ),
    }),
    columnHelper.accessor("kuName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("kurdishName")} />
      ),
    }),
    columnHelper.accessor("createdAt", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("date")} />
      ),
      filterFn: (row, id, value) => {
        if (!value || !Array.isArray(value)) return true;
        const rawCell = row.getValue(id) as
          | Date
          | string
          | number
          | { toDate: () => Date }
          | undefined;
        if (!rawCell) return false;
        const date =
          typeof rawCell === "object" && "toDate" in rawCell
            ? rawCell.toDate()
            : new Date(rawCell);
        return date >= value[0] && date <= value[1];
      },
      cell: ({ getValue }) => {
        const raw = getValue();
        if (!raw) return "-";
        const date =
          typeof raw === "object" && "toDate" in raw
            ? raw.toDate()
            : new Date(raw);
        return (
          <div className="flex flex-col text-left">
            <span className="text-xs text-gray-900">
              {formatDistanceToNow(date)}
            </span>
            <span className="text-xs text-gray-500">
              {format(date, "MMM d, yyyy")}
            </span>
          </div>
        );
      },
    }),
    columnHelper.display({
      id: "image",
      header: t("image"),
      cell: ({ row }) => (
        <div className="relative w-14 h-14">
          <Image
            src={row.original.images?.[0] || "/placeholder.png"}
            alt=""
            fill
            className="object-cover"
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t("actions")}</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() =>
                router.push(`/admin/sub-categories/edit/${row.original.id}`)
              }
            >
              {t("edit")}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                router.push(`/admin/sub-categories/view/${row.original.id}`)
              }
            >
              {t("view")}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              <TableDeleteDialog
                title={t("deleteSubCategory")}
                itemName={row.original.enName}
                itemImage={row.original.images?.[0]}
                onConfirm={() => handleDelete(row)}
                trigger={<span className="w-full ">{t("delete")}</span>}
              />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    }),
  ];

  const table = useReactTable({
    data: safeData,
    columns,
    getRowId: (row) => row.id,
    state: tableState.state,

    enableRowSelection: true,
    onColumnFiltersChange: tableState.setColumnFilters,
    onColumnOrderChange: tableState.setColumnOrder,
    onRowSelectionChange: tableState.setRowSelection,
    onSortingChange: tableState.setSorting,
    onGlobalFilterChange: tableState.setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    onPaginationChange: tableState.setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: localizedSearchFilter(),
  });

  const { isDeleting, handleDelete, handleSelectedRowsDelete } =
    useTableActions({
      table,
      deleteAction: deleteSubCategory,
      setColumnOrder: tableState.setColumnOrder,
      t,
    });

  const selectedCount = Object.keys(tableState.state.rowSelection).length;

  const mapRowData = (original: SubCategory, isCSV: boolean) => {
    const dateObj =
      original.createdAt &&
      typeof original.createdAt === "object" &&
      "toDate" in original.createdAt
        ? original.createdAt.toDate()
        : new Date(original.createdAt as string | number | Date);

    const rawDateStr =
      dateObj && isValid(dateObj)
        ? format(dateObj, "yyyy-MM-dd HH:mm:ss")
        : "_";

    let categoryName = "_";
    if (original.categoryType && Array.isArray(categoriesData)) {
      const matchingCategory = categoriesData.find(
        (cat: { id: string; enName: string; arName: string; kuName: string }) =>
          cat.id === original.categoryType,
      );
      categoryName = matchingCategory?.enName;
    }

    return {
      ID: original.id,
      [t("categoryType")]: categoryName,
      [t("englishName")]: original.enName,
      [t("arabicName")]: original.arName,
      [t("kurdishName")]: original.kuName,
      [t("date")]: isCSV && dateObj ? `="${rawDateStr}"` : rawDateStr,
    };
  };

  if (error) return <div>{String(error)}</div>;

  return (
    <div className="flex-1 m-4 rounded-xl space-y-8 ">
      <DashboardStatsCards
        firstTotalLabel={t("totalSubCategories")}
        firstLabelCount={totalSubCategories}
        firstLabelAdded={itemsAddedThisMonth}
        secondTotalLabel={t("totalProducts")}
        secondLabelCount={500}
        secondLabelAdded={12}
        topLabel={t("topSubCategory")}
        topLabelName={t("mobileAndTablets")}
        topLabelPresent={45}
        inactiveLabel={t("inactive")}
        inactiveLabelCount={0}
      />

      <div className="bg-white border p-4 rounded-xl">
        <div className=" items-center justify-end gap-4 ">
          <div className="flex items-center gap-2 justify-between mb-4">
            <Breadcrumbs items={[{ label: "subCategoriesList" }]} />

            <div className="flex items-center gap-2 justify-end">
              {selectedCount > 0 && (
                <TableDeleteDialog
                  title={t("deleteMultipleSubCategories")}
                  batchCount={selectedCount}
                  disabled={isDeleting}
                  onConfirm={handleSelectedRowsDelete}
                  trigger={
                    <Button variant={"destructive"}>
                      {t("deleteSelected")}
                      <Trash2 />
                    </Button>
                  }
                />
              )}
              <TableDateRangeFilter table={table} columnId="createdAt" />
              <DataTableViewOptions table={table} />
              <Button
                onClick={() =>
                  downloadTableAsCSV({
                    table,
                    filename: "sub-categories-report",
                    t,
                    mapRowData,
                  })
                }
                variant={"csv"}
                className="flex"
              >
                <StickyNotes />
              </Button>
              <Button
                onClick={() =>
                  downloadTableAsExcel({
                    table,
                    filename: "sub-categories-report",
                    t,
                    mapRowData,
                  })
                }
                variant={"excel"}
                className="flex"
              >
                <Sheet />
              </Button>
              <Link href={`sub-categories/new`}>
                <Button className="flex">
                  {t("new")} <Plus />
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-2 justify-end">
            <TableSearchInput
              table={table}
              options={[
                { label: t("categoryType"), value: "categoryType" },
                { label: t("englishName"), value: "enName" },
                { label: t("arabicName"), value: "arName" },
                { label: t("kurdishName"), value: "kuName" },
                { label: "ID", value: "id" },
              ]}
            />
          </div>
        </div>

        <GenericDataTable
          table={table}
          columnOrder={tableState.state.columnOrder}
          onDragEnd={tableState.handleDragEnd}
        />
      </div>
    </div>
  );
};

export default SubCategoryListView;
