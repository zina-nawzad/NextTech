"use client";

import { useTranslations } from "next-intl";
import { Folder, CalendarPlus, Layers, AlertCircle } from "lucide-react";
import { StatsCardsProps } from "@/type/table-type";

export function DashboardStatsCards({
  firstTotalLabel,
  firstLabelCount,
  firstLabelAdded,

  secondTotalLabel,
  secondLabelCount,
  secondLabelAdded,

  topLabel,
  topLabelName,
  topLabelPresent,

  inactiveLabel,
  inactiveLabelCount,
}: StatsCardsProps) {
  const t = useTranslations();

  const cards = [
    {
      label: firstTotalLabel,
      value: firstLabelCount,
      subtext: `+${firstLabelAdded} ${t("addedThisMonth")}`,
      icon: Folder,
      bgIconClass: "text-green-500 bg-green-100",
      borderClass: "border-green-300",
      subtextClass: "text-green-600",
    },
    {
      label: secondTotalLabel,
      value: secondLabelCount,
      subtext: `+${secondLabelAdded} ${t("addedThisMonth")}`,
      icon: CalendarPlus,
      bgIconClass: "text-blue-500 bg-blue-100",
      borderClass: "border-blue-300",
      subtextClass: "text-blue-600",
    },
    {
      label: topLabel,
      value: topLabelName,
      subtext: `${topLabelPresent}% ${t("ofTotalSales")}`,
      icon: Layers,
      bgIconClass: "text-orange-500 bg-orange-100",
      borderClass: "border-orange-300",
      subtextClass: "text-orange-600",
    },
    {
      label: inactiveLabel,
      value: inactiveLabelCount,
      subtext: t("needsAttention"),
      icon: AlertCircle,
      bgIconClass: "text-red-500 bg-red-100",
      borderClass: "border-red-300",
      subtextClass: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      {cards.map((card, index) => {
        const IconComponent = card.icon;

        return (
          <div
            key={index}
            className={`relative overflow-hidden rounded-2xl border space-y-3 ${card.borderClass} bg-white/80 p-4 min-w-0 flex flex-col justify-between`}
          >
            <div className="flex items-start justify-between">
              <p className="text-sm text-foreground/80 font-medium">
                {card.label}
              </p>

              <div className={`rounded-xl shrink-0 z-10 ${card.bgIconClass}`}>
                <IconComponent size={20} strokeWidth={2} />
              </div>

              <div
                className={`${card.bgIconClass} absolute w-16 h-16 -top-3 -right-3 rounded-2xl opacity-40 pointer-events-none`}
              />
            </div>

            <h3 className="font-bold text-xl text-neutral-900">{card.value}</h3>

            <p
              className={`text-xs font-medium flex items-center gap-1.5 ${card.subtextClass}`}
            >
              {card.subtext}
            </p>
          </div>
        );
      })}
    </div>
  );
}
