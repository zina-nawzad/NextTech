import { FilterFn } from "@tanstack/react-table";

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
