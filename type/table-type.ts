import { Display_Size } from './../lib/helper';
import { Column, Table } from "@tanstack/react-table";
import { DragEndEvent } from "@dnd-kit/core";
import { Control, FieldErrors } from 'react-hook-form';
import { MobileTabletFormValues } from '@/validation/schema';

export interface CategoryAndBrand {
  id: string;
  enName: string;
  arName: string;
  kuName: string;
  createdAt: Date | string | number | {toDate: ()=> Date};
  images?: string[];
}
export interface SubCategory {
  id: string;
  enName: string;
  arName: string;
  kuName: string;
  categoryType: string;
  createdAt: Date | string | number | {toDate: ()=> Date};
  images?: string[];
}
export interface MobileTabletForm {
  id: string;
  enName: string;
  arName: string;
  kuName: string;
  categoryType: string;
  subCategoryType: string;
  brandType: string;
  displaySize: string;
  refreshRate: string;
  ramCapacity: string;
  simCardSlots: string;
  batteryCapacity: string;
  processor: string;
  internalStorageCapacity: string;
  colorsWithImages: [{ colorName: "", images: []}
],
  frontCamera: string;
  rearCamera: string;
  createdAt: Date | string | number | {toDate: ()=> Date};
  images?: string[];
}


export interface CategoriesAndBrandsFormProps {
  id?: string;
  type: "categories" | "brands"
}

export interface AdminFormProps {
  id?: string;
}

export interface SubCategoryFormProps {
  id?: string;
}
export interface MobileTabletFormProps {
  id?: string;
}

export interface ViewPageProps {
  params: Promise<{id: string}>
}

export interface UseTableActionsOptions<TData> {
  table: Table<TData>;
  deleteAction: (payload: { id: string }) => Promise<unknown>;
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  t: (key: string) => string;
}

export interface ExportConfig<TData> {
  table: Table<TData>;
  filename: string;
  t: (key: string) => string;
  mapRowData: (
    original: TData,
    isCSV: boolean
  ) => Record<string, string | number | boolean | null | undefined>;
}

export interface GenericDataTableProps<TData> {
  table: Table<TData>;
  columnOrder: string[];
  onDragEnd: (event: DragEndEvent) => void;
  t?: (key: string) => string;
}

export interface UseGenericTableOptions {
  initialColumns: string[];
  initialPageSize?: number;
}

export interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>;
  title: string;
}

export interface DataTablePaginationProps<TData> {
  table: Table<TData>;
}

export interface TableDateRangeFilterProps<TData> {
  table: Table<TData>;
  columnId: string;
}

export interface TableDeleteDialogProps {
  trigger: React.ReactNode;
  title: string;
  onConfirm: () => void | Promise<void>;
  disabled?: boolean;
  itemName?: string;
  itemImage?: string;
  batchCount?: number;
}
 
export interface ViewDeleteProps {
id: string;
  enName?: string;
  image?: string;
  deleteAction: (payload: { id: string }) => Promise<void>;
  redirectPath: string;         
  editPath: string;            
  successKey?: string;          
  errorKey?: string;         
  dialogTitleKey?: string;
}
 
export interface DeleteButton {
  id: string;
  deleteAction: (payload: { id: string }) => Promise<void>;
}
 

export interface SearchFilterOption<TData> {
  label: string;
  value: keyof TData;
}

export interface TableSearchInputProps<TData> {
  table: Table<TData>;
  options: SearchFilterOption<TData>[];
}


export interface EditPageProps {
  params: Promise<{ id: string }> | { id: string }; 
}

export interface StatsCardsProps {
  firstTotalLabel?: string;
  firstLabelCount?: number;
  firstLabelAdded?: number;
  secondTotalLabel?: string;
  secondLabelCount?: number;
  secondLabelAdded?: number;
  topLabel?: string;
  topLabelName?: string;
  topLabelPresent?: number;
  inactiveLabel?: string;
  inactiveLabelCount?: number;
}