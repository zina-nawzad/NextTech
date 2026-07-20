import { useTranslations } from "next-intl";
import React from "react";

interface GenderToggleProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const GenderToggle: React.FC<GenderToggleProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  const t = useTranslations();

  const options = [
    { id: "male", label: t("male") },
    { id: "female", label: t("female") },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={t("gender")}
      className="inline-flex w-full p-0.5 border border-primary/40 rounded-sm max-w-xs"
    >
      {options.map((option) => {
        const isSelected = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onChange(option.id)}
            className={`
              flex-1 text-xs p-1 rounded-sm transition-all duration-200
              ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
              ${isSelected ? "bg-primary text-white" : "text-primary/30 "}
            `}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
