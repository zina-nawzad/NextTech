import z from "zod";

export const dataSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(2, "Slug must be at least 2 characters"),
 images: z.array(z.union([z.instanceof(File), z.string()])).min(1)});


 export const categoryDataSchema = z.object({
  enName: z.string().min(2, "Name must be at least 2 characters"),
  arName: z.string().min(2, "Name must be at least 2 characters"),
  kuName: z.string().min(2, "Name must be at least 2 characters"),
  images: z.array(z.union([z.instanceof(File), z.string()])).min(1),
});

export type categoryFormValues = z.infer<typeof categoryDataSchema>;
export type FormValues = z.infer<typeof dataSchema>;