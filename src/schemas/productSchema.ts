import { z } from 'zod';

export const productSchema = z.object({
  id: z.string().optional(),
  name: z
    .string()
    .min(2, { message: 'Product name must be at least 2 characters' })
    .max(100, { message: 'Product name cannot exceed 100 characters' }),
  sku: z
    .string()
    .min(1, { message: 'SKU is required' })
    .max(50, { message: 'SKU cannot exceed 50 characters' }),
  category: z
    .string()
    .min(2, { message: 'Category must be at least 2 characters' })
    .max(50, { message: 'Category cannot exceed 50 characters' }),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .min(0, { message: 'Price must be 0 or greater' }),
  stock: z
    .number({ invalid_type_error: 'Stock must be a number' })
    .int({ message: 'Stock must be a whole number' })
    .min(0, { message: 'Stock cannot be negative' }),
  reorderLevel: z
    .number({ invalid_type_error: 'Reorder level must be a number' })
    .int({ message: 'Reorder level must be a whole number' })
    .min(0, { message: 'Reorder level cannot be negative' }),
  isActive: z.boolean(),
  description: z.string().max(500, { message: 'Description cannot exceed 500 characters' }).optional(),
});

export type ProductInput = z.infer<typeof productSchema>;
