import z from "zod";

export const dataSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(2, "Slug must be at least 2 characters"),
 images: z.array(z.union([z.instanceof(File), z.string()])).min(1)});


 export const categoryAndBrandDataSchema = z.object({
  enName: z.string().min(2, "Name must be at least 2 characters"),
  arName: z.string().min(2, "Name must be at least 2 characters"),
  kuName: z.string().min(2, "Name must be at least 2 characters"),
  images: z.array(z.union([z.instanceof(File), z.string()])).min(1),
});
 export const subCategoryDataSchema = z.object({
  categoryType: z.string().min(1, "Please select a parent category"),
  enName: z.string().min(2, "Name must be at least 2 characters"),
  arName: z.string().min(2, "Name must be at least 2 characters"),
  kuName: z.string().min(2, "Name must be at least 2 characters"),
  images: z.array(z.union([z.instanceof(File), z.string()])).min(1),
});
 export const mobileTabletDataSchema = z.object({
  categoryType: z.string().min(1, "Please select a parent category"),
  subCategoryType: z.string().min(1, "Please select a sub-category"),
  brandType: z.string().min(1, "Please select a Brand Type"),
  enName: z.string().min(2, "Name must be at least 2 characters"),
  arName: z.string().min(2, "Name must be at least 2 characters"),
  kuName: z.string().min(2, "Name must be at least 2 characters"),
  processor: z.string().min(2, "Name must be at least 2 characters"),
  internalStorageCapacity: z.string().min(2, "Name must be at least 2 characters"),
  frontCamera: z.string().min(2, "Name must be at least 2 characters"),
  rearCamera: z.string().min(2, "Name must be at least 2 characters"),
  displaySize: z.string().min(2, "Select Display Size"),
  refreshRate: z.string().min(2, "Select Display Size"),
  ramCapacity: z.string().min(2, "Select Display Size"),
  simCardSlots: z.string().min(2, "Select Display Size"),
  batteryCapacity: z.string().min(2, "Select Display Size"),
  images: z.array(z.union([z.instanceof(File), z.string()])).min(1),
  colorsWithImages: z.array(z.object({
  colorName: z.string().min(1, "Color name is required"),
  images: z.array(z.union([z.instanceof(File), z.string()])).min(1),
    })).min(1, "Add at least one color variant"),});


export const adminUserFormSchema =  z.object({
  images: z.array(z.any()).min(1, "Profile picture image is required"),
  enName: z.string().min(2, "Name must be at least 2 characters"),
  arName: z.string().min(2, "Name must be at least 2 characters"),
  kuName: z.string().min(2, "Name must be at least 2 characters"),
  gender: z.string().min(1, "Gender is required"),
  email: z.string().email("Invalid email address"),
  phoneNum: z.string().min(6, "Phone number is required"),
  status: z.string().min(1, "Status is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  nationalId: z.string().min(2, "National ID is required"),
  country: z.string().min(1, "Please select a country"),
  state: z.string().min(1, "Please select a state/province"),
  city: z.string().min(1, "Please select a city"),
  homeAddress: z.string().min(5, "Home address is required"),
  jobTitle: z.string().min(1, "Job title selection is required"),
  department: z.string().min(1, "Department selection is required"),
  role: z.string().min(1, "Role selection is required"),               
});


export type categoryAndBrandFormValues = z.infer<typeof categoryAndBrandDataSchema>;
export type subCategoryFormValues = z.infer<typeof subCategoryDataSchema>;
export type FormValues = z.infer<typeof dataSchema>;
export type AdminUserFormValues = z.infer<typeof adminUserFormSchema>;
export type MobileTabletFormValues = z.infer<typeof mobileTabletDataSchema>;