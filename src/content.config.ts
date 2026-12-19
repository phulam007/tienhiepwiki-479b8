import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const nhanVat = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/nhan-vat' }),
  schema: z.object({
    ten: z.string(),
    moTa: z.string().optional(),
    boTruyen: z.string(),
    canhGioi: z.string(),
    xuatThan: z.string(),
    monPhai: z.string().optional(),
    tags: z.array(z.string()),
    anh: z.string().regex(/^\/images\/nhan-vat\/[a-z0-9-]+\.webp$/).optional(),
    anhAlt: z.string().optional(),
    doiChieu: z.boolean().optional(),
    changTruyen: z.string().optional(),
    tenKhac: z.array(z.string()).optional(),
    tenKhacTimKiem: z.array(z.string()).optional(),
  }),
});

export const collections = { nhanVat };
