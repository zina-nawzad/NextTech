"use client";

import { Header } from "@tanstack/react-table";

interface TableResizerProps<TData, TValue> {
  header: Header<TData, TValue>;
}

export function TableResizer<TData, TValue>({
  header,
}: TableResizerProps<TData, TValue>) {
  // If this specific column configuration has resizing disabled, don't render anything
  if (!header.column.getCanResize()) return null;

  return (
    <div
      onMouseDown={header.getResizeHandler()}
      onTouchStart={header.getResizeHandler()}
      className={`absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity z-30 ${
        header.column.getIsResizing() ? "bg-blue-600 opacity-100 w-1.5" : ""
      }`}
    />
  );
}
