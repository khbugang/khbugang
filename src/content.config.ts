import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { COLUMN_CATEGORIES } from './data/columnCategories';

// 건강칼럼: src/content/column/ 에 .md 파일을 추가하면 글이 하나 생깁니다.
// 파일 이름이 주소가 됩니다. 예) early-waking.md → /column/early-waking/
const column = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/column' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(COLUMN_CATEGORIES),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // true 이면 미리보기에만 나오고 실제 홈페이지에는 나오지 않습니다.
    draft: z.boolean().default(false),
    references: z.array(z.object({ text: z.string(), url: z.url().optional() })).default([]),
  }),
});

export const collections = { column };
