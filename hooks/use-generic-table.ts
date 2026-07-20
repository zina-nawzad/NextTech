"use client";

import { useState } from "react";
import { 
  SortingState, 
  PaginationState, 
  RowSelectionState, 
  ColumnFiltersState 
} from "@tanstack/react-table";
import { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { UseGenericTableOptions } from "@/type/table-type";

export function useGenericTable({ initialColumns, initialPageSize = 50 }: UseGenericTableOptions) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [rowSelection, setRowSelection] = useState<RowSelectionState>( {});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnOrder, setColumnOrder] = useState<string[]>(initialColumns);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder((prev) => {
        const oldIndex = prev.indexOf(active.id as string);
        const newIndex = prev.indexOf(over.id as string);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };

  return {
    state: { sorting, globalFilter, pagination, rowSelection, columnOrder, columnFilters },
    setSorting,
    setGlobalFilter,
    setPagination,
    setRowSelection,
    setColumnFilters,
    setColumnOrder,
    handleDragEnd,
  };
}