"use client";

import { useState } from "react";
import { Table } from "@tanstack/react-table";
import { CalendarDays, X, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  format,
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
} from "date-fns";

interface TableDateRangeFilterProps<TData> {
  table: Table<TData>;
  columnId: string;
}

export function TableDateRangeFilter<TData>({
  table,
  columnId,
}: TableDateRangeFilterProps<TData>) {
  const t = useTranslations();
  const column = table.getColumn(columnId);

  const currentFilterValue = column?.getFilterValue() as
    | [Date, Date]
    | undefined;

  const [selectedPreset, setSelectedPreset] = useState<string>(
    currentFilterValue ? "custom" : "all",
  );

  const [fromDate, setFromDate] = useState<Date | undefined>(
    currentFilterValue?.[0],
  );
  const [toDate, setToDate] = useState<Date | undefined>(
    currentFilterValue?.[1],
  );
  const [fromMonth, setFromMonth] = useState<Date>(
    currentFilterValue?.[0] || new Date(),
  );
  const [toMonth, setToMonth] = useState<Date>(
    currentFilterValue?.[1] || new Date(),
  );
  const [isOpen, setIsOpen] = useState(false);

  const applyFilter = (start: Date | undefined, end: Date | undefined) => {
    if (start && end) {
      column?.setFilterValue([startOfDay(start), endOfDay(end)]);
    } else {
      column?.setFilterValue(undefined);
    }
  };

  const handleClear = () => {
    setSelectedPreset("all");
    setFromDate(undefined);
    setToDate(undefined);
    column?.setFilterValue(undefined);
    setIsOpen(false);
  };

  const handlePresetSelect = (presetValue: string) => {
    setSelectedPreset(presetValue);

    const now = new Date();
    let start: Date;
    let end: Date;

    switch (presetValue) {
      case "today":
        start = startOfDay(now);
        end = endOfDay(now);
        break;
      case "week":
        start = startOfWeek(now, { weekStartsOn: 0 });
        end = endOfWeek(now, { weekStartsOn: 0 });
        break;
      case "month":
        start = startOfMonth(now);
        end = endOfMonth(now);
        break;
      default:
        return;
    }

    setFromDate(start);
    setToDate(end);
    setFromMonth(start);
    setToMonth(end);
    applyFilter(start, end);
    setIsOpen(false);
  };

  const handleApplyCustomRange = () => {
    if (fromDate && toDate) {
      applyFilter(fromDate, toDate);
      setIsOpen(false);
    }
  };

  const presets = [
    { label: t("today") || "Today", value: "today" },
    { label: t("thisWeek") || "This Week", value: "week" },
    { label: t("thisMonth") || "This Month", value: "month" },
  ];

  let activeLabel = t("rangeByDate");

  if (selectedPreset !== "all" && selectedPreset !== "custom") {
    activeLabel =
      presets.find((p) => p.value === selectedPreset)?.label || activeLabel;
  } else if (currentFilterValue) {
    const [start, end] = currentFilterValue;
    activeLabel = `${format(start, "LLL dd, yyyy")} → ${format(end, "LLL dd, yyyy")}`;
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center justify-between gap-2 relative h-9 px-3 bg-gray-50 text-gray-700 font-medium cursor-pointer"
        >
          <CalendarDays className="h-4 w-4" />
          <span className="text-sm">{activeLabel}</span>

          <ChevronDown className="h-3 w-3 opacity-70" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-auto p-4 space-y-4 max-w-[95vw] sm:max-w-none shadow-lg border-slate-200"
      >
        <div className="flex items-center gap-2 min-w-[320px]">
          <div className="flex flex-1 gap-2">
            {presets.map((preset) => (
              <Button
                key={preset.value}
                variant={
                  selectedPreset === preset.value ? "default" : "outline"
                }
                size="sm"
                className="flex-1 text-xs font-medium cursor-pointer"
                onClick={() => handlePresetSelect(preset.value)}
              >
                {preset.label}
              </Button>
            ))}
          </div>
          <Button variant="destructive" size="sm" onClick={() => handleClear()}>
            <X className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>{t("clearDate")}</span>
          </Button>
        </div>

        <div className="h-px bg-slate-100" />

        <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-gray-700 block px-1">
                {t("from")}
              </span>
              <div className="rounded-md border border-gray-100 p-1 bg-white">
                <Calendar
                  mode="single"
                  selected={fromDate}
                  captionLayout="dropdown"
                  onSelect={(date) => {
                    setSelectedPreset("custom");
                    const start = date ? startOfDay(date) : undefined;
                    setFromDate(start);
                    if (start && toDate && start > toDate) {
                      setToDate(undefined);
                    }
                  }}
                  disabled={(date) => date > new Date()}
                  month={fromMonth}
                  onMonthChange={setFromMonth}
                  fixedWeeks
                  className="p-0"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-gray-700 block px-1">
                {t("to")}
              </span>
              <div className="rounded-md border border-gray-100 p-1 bg-white">
                <Calendar
                  mode="single"
                  selected={toDate}
                  captionLayout="dropdown"
                  onSelect={(date) => {
                    setSelectedPreset("custom");
                    setToDate(date ? endOfDay(date) : undefined);
                  }}
                  month={toMonth}
                  onMonthChange={setToMonth}
                  disabled={(date) =>
                    date > new Date() ||
                    (fromDate ? date < startOfDay(fromDate) : false) ||
                    date < new Date("1900-01-01")
                  }
                  fixedWeeks
                  className="p-0"
                />
              </div>
            </div>
          </div>

          {selectedPreset === "custom" && (
            <div className="flex justify-end pt-2 border-t border-slate-100">
              <Button
                size="sm"
                disabled={!fromDate || !toDate}
                onClick={handleApplyCustomRange}
                className="cursor-pointer"
              >
                {t("applyRange")}
              </Button>
            </div>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
