"use client";

import { useState, useEffect } from "react";
import { Table } from "@tanstack/react-table";
import { Input } from "@/components/ui/input";
import { ChevronDown, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export interface SearchFilterOption<TData> {
  label: string;
  value: keyof TData;
}

interface TableSearchInputProps<TData> {
  table: Table<TData>;
  options: SearchFilterOption<TData>[];
}

export function TableSearchInput<TData>({
  table,
  options,
}: TableSearchInputProps<TData>) {
  const t = useTranslations();
  const [value, setValue] = useState("");
  const [selectedOption, setSelectedOption] = useState<
    SearchFilterOption<TData>
  >(options[0]);
  useEffect(() => {
    table.setGlobalFilter(undefined);
    table.setColumnFilters([
      {
        id: selectedOption.value as string,
        value: value || undefined,
      },
    ]);
  }, [value, selectedOption, table]);

  const handleClear = () => {
    setValue("");
    table.setGlobalFilter(undefined);
    table.setColumnFilters([]);
  };

  return (
    <div className="flex items-center border border-gray-200 rounded-md bg-transparent flex-1 w-full overflow-hidden">
      <DropdownMenu>
        <DropdownMenuTrigger
          asChild
          className="rounded-l-md rounded-r-none! m-0! w-28!"
        >
          <Button className="flex items-center justify-between m-0!">
            {selectedOption.label}
            <ChevronDown className="h-3! w-3!" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          {options.map((option) => (
            <DropdownMenuItem
              key={option.value as string}
              className="cursor-pointer"
              onClick={() => {
                setSelectedOption(option);
                setValue("");
                table.setGlobalFilter(undefined);
                table.setColumnFilters([]);
              }}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="relative flex items-center flex-1 px-3 min-w-3xl pr-9">
        <Search className="h-4 w-4 text-gray-400 mr-2 shrink-0" />
        <Input
          type="text"
          placeholder={`${t("search")}...`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-8 bg-transparent text-sm w-full shadow-none"
        />

        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 p-1 text-red-600 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
