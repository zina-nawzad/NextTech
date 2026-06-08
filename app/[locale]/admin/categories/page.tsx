"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useCategories } from "@/lib/firebase/categories/read";
import {
  CalendarDays,
  Edit,
  FileText,
  Grip,
  Plus,
  Sheet,
  Trash2,
  Trash2Icon,
} from "lucide-react";
import Image from "next/image";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
  PaginationState,
  getPaginationRowModel,
  RowSelectionState,
  getFilteredRowModel,
  ColumnFiltersState,
} from "@tanstack/react-table";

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

import { useState } from "react";
import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { deleteCategory } from "@/lib/firebase/categories/write";
import { useRouter } from "next/navigation";
import { DataTablePagination } from "@/components/table/pagination";
import { DataTableViewOptions } from "@/components/table/column-toggle";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { useTranslations } from "next-intl";

import {
  DndContext,
  DragEndEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { format, formatDistanceToNow } from "date-fns";
import { localizedSearchFilter } from "@/components/table/helper-table";
import {
  SearchFilterOption,
  TableSearchInput,
} from "@/components/table/table-search-input";
import { TableDateRangeFilter } from "@/components/table/table-date-range-filter";

type Category = {
  id: string;
  enName: string;
  arName: string;
  kuName: string;
  images?: string[];
  createdAt: any;
};

const columnHelper = createColumnHelper<Category>();

const DraggableTableHeader = ({ header }: { header: any }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: header.id,
    });

  const inlineStyles = {
    transform: CSS.Translate.toString(transform),
    transition,
  };

  return (
    <TableHead
      ref={setNodeRef}
      style={inlineStyles}
      className={`relative group transition-colors z-10 `}
    >
      <div className="flex items-center gap-1">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab mr-1 text-dark p-0.5 rounded opacity-100 transition-opacity"
        >
          <Grip className="h-3 w-3" />
        </div>
        {header.isPlaceholder
          ? null
          : flexRender(header.column.columnDef.header, header.getContext())}
      </div>
    </TableHead>
  );
};

const ListView = () => {
  const t = useTranslations();
  const { data: categories, error } = useCategories();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const safeData: Category[] = Array.isArray(categories) ? categories : [];
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  const [columnOrder, setColumnOrder] = useState<string[]>([
    "select",
    "number",
    "id",
    "enName",
    "arName",
    "kuName",
    "image",
    "actions",
    "createdAt",
  ]);
  const categorySearchOptions: SearchFilterOption<Category>[] = [
    { label: t("englishName"), value: "enName" },
    { label: t("arabicName"), value: "arName" },
    { label: t("kurdishName"), value: "kuName" },
    { label: "ID", value: "id" },
  ];

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const handleDelete = async (row: any) => {
    const item = row.original;
    try {
      setIsDeleting(true);
      row.toggleSelected(false);
      await deleteCategory({ id: item?.id });
      toast.success(t("categoryDeletedSuccessfully"));
    } catch (error) {
      toast.error(t("failedToDeleteCategory"));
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
        selectedRows.map((row) => deleteCategory({ id: row.original.id })),
      );
      toast.success(t("selectedCategoriesDeletedSuccessfully"));
      table.resetRowSelection();
    } catch (error) {
      toast.error(t("failedToDeleteSelectedCategories"));
    }

    setIsDeleting(false);
  };
  const handleUpdate = (item: Category) => {
    router.push(`/admin/categories/edit/${item.id}`);
  };

  const columns = [
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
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

    columnHelper.accessor("enName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("englishName")} />
      ),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("arName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("arabicName")} />
      ),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("kuName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("kurdishName")} />
      ),
      cell: (info) => info.getValue(),
    }),

    columnHelper.accessor("createdAt", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title={t("date")} />
      ),
      // Add custom range comparison logic here:
      filterFn: (row, columnId, filterValue) => {
        if (!filterValue || !Array.isArray(filterValue)) return true;

        const cellRawValue = row.getValue(columnId) as any;
        if (!cellRawValue) return false;

        // Safely converts Firestore Timestamp objects to JS Dates
        const dateValue =
          typeof cellRawValue.toDate === "function"
            ? cellRawValue.toDate()
            : new Date(cellRawValue);

        const [start, end] = filterValue;
        return dateValue >= start && dateValue <= end;
      },
      cell: ({ getValue }) => {
        const rawTimestamp = getValue();
        if (!rawTimestamp) return "-";

        const date = rawTimestamp.toDate();

        return (
          <div className="flex flex-col text-left">
            <span className="text-sm font-medium text-gray-900">
              {formatDistanceToNow(date)}
            </span>
            <span className="text-xs font-medium text-gray-500">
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
            alt={row.original.enName || "category"}
            fill
            className="object-cover"
          />
        </div>
      ),
    }),

    columnHelper.display({
      id: "actions",
      header: t("actions"),
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            onClick={() => handleUpdate(row.original)}
            variant="secondary"
            size="icon"
          >
            <Edit className="h-4 w-4" />
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-red-50 cursor-pointer"
                size="icon"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent
              size="default"
              className="max-w-md rounded-xl font-sans"
            >
              <AlertDialogHeader className="relative flex flex-col items-center text-center pt-2">
                <div className="relative w-16 h-16 mb-4 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                  <Image
                    src={row.original.images?.[0] || "/placeholder.png"}
                    alt={row.original.enName || "category"}
                    fill
                    className="object-cover"
                  />
                </div>

                <AlertDialogTitle className="text-xl font-semibold text-gray-900">
                  {t("deleteCategory?")}
                </AlertDialogTitle>

                <AlertDialogDescription className="text-sm text-gray-500 mt-1">
                  {t("AreYouSureYouWantToDelete")}{" "}
                  <span className="text-red-600 font-semibold inline-block">
                    {row.original.enName}
                  </span>
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter className="gap-2 sm:space-x-0">
                <AlertDialogCancel variant="outline" className="flex-1">
                  {t("cancel")}
                </AlertDialogCancel>
                <AlertDialogAction
                  className="flex-1 bg-red-600! text-red-50!"
                  onClick={() => handleDelete(row)}
                >
                  {t("delete")}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      ),
    }),
  ];
  const table = useReactTable({
    data: safeData,
    columns,
    getRowId: (row) => row.id,
    state: {
      sorting,
      globalFilter,
      pagination,
      rowSelection,
      columnOrder,
      columnFilters,
    },
    enableRowSelection: true,
    onColumnFiltersChange: setColumnFilters,
    onColumnOrderChange: setColumnOrder,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: localizedSearchFilter(),
  });

  const selectedCount = Object.keys(rowSelection).length;
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder((columns) => {
        const oldIndex = columns.indexOf(active.id as string);
        const newIndex = columns.indexOf(over.id as string);
        return arrayMove(columns, oldIndex, newIndex);
      });
    }
  }

  if (error) {
    return <div>{String(error)}</div>;
  }

  return (
    <div className="flex-1 bg-white p-4 rounded-xl m-4 space-y-4">
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            {
              label: "categoriesList",
            },
          ]}
        />

        <div className="flex items-center gap-4 justify-end">
          <TableDateRangeFilter table={table} columnId="createdAt" />
          <DataTableViewOptions table={table} />

          <Link href="/admin/categories/new">
            <Button className="flex">
              {t("create")} <Plus />
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex items-center justify-end gap-4">
        <TableSearchInput table={table} options={categorySearchOptions} />
        {selectedCount > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="flex gap-2">
                <Trash2 />
                {t("deleteSelected")}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="max-w-md rounded-xl font-sans">
              <AlertDialogHeader className="flex flex-col items-center text-center pt-2">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <Trash2Icon className="h-6 w-6" />
                </div>
                <AlertDialogTitle className="text-xl font-semibold text-gray-900">
                  {t("deleteMultipleCategories") ||
                    "Delete Multiple Categories?"}
                </AlertDialogTitle>
                <AlertDialogDescription className="text-sm text-gray-500 mt-1">
                  {t("confirmBatchDeleteText")}{" "}
                  <span className="font-bold text-red-600">
                    {selectedCount} {t("selectedItems")}
                  </span>{" "}
                  {t("thisActionIsIrreversible")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2 sm:space-x-0 mt-4">
                <AlertDialogCancel variant="outline" className="flex-1">
                  {t("cancel")}
                </AlertDialogCancel>
                <AlertDialogAction
                  className="flex-1 bg-red-600! text-red-50!"
                  disabled={isDeleting}
                  onClick={handleSelectedRowsDelete}
                >
                  {t("delete")}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
        <Button className="flex bg-green-50! text-green-700!">
          CSV File <Sheet />
        </Button>
        <Button className="flex bg-fuchsia-50 text-fuchsia-700!">
          PDF File <FileText />
        </Button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-gray-50">
                <SortableContext
                  items={columnOrder}
                  strategy={horizontalListSortingStrategy}
                >
                  {headerGroup.headers.map((header) => (
                    <DraggableTableHeader key={header.id} header={header} />
                  ))}
                </SortableContext>
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getPaginationRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TableCell colSpan={columns.length} className="p-0">
                <DataTablePagination table={table} />
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </DndContext>
    </div>
  );
};

export default ListView;
