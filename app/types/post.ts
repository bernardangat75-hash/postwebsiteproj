import { z } from "zod";

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export const PostFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required.")
    .max(100, "Title must be 100 characters or fewer."),
  content: z.string().trim().min(1, "Content is required."),
  imageFile: z
    .instanceof(File)
    .nullable()
    .optional()
    .refine(
      (file) => !file || file.type.startsWith("image/"),
      "Selected file must be an image.",
    )
    .refine(
      (file) => !file || file.size <= MAX_IMAGE_SIZE_BYTES,
      "Image must be 5 MB or smaller.",
    ),
});

export const PostSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  imageUrl: z.string().nullable().optional(),
});

export const PostsListSchema = z.array(PostSchema);

export type PostFormValues = z.infer<typeof PostFormSchema>;
export type Post = z.infer<typeof PostSchema>;
