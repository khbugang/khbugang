import { getCollection, type CollectionEntry } from 'astro:content';

export type Column = CollectionEntry<'column'>;

// 초안은 개발 화면과 Netlify 미리보기에서만 보입니다.
export const SHOW_DRAFTS =
  import.meta.env.DEV || ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT ?? '');

export async function getColumns(): Promise<Column[]> {
  const items = await getCollection('column', ({ data }) => SHOW_DRAFTS || !data.draft);
  return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const columnPath = (item: Column) => `/column/${item.id}/`;
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
export const displayDate = (date: Date) => isoDate(date).replaceAll('-', '. ') + '.';

/** 사이트맵과 llms.txt 에 넣을 공개된 글 목록 */
export async function getPublishedPages() {
  const items = (await getColumns()).filter((item) => !item.data.draft);
  return items.map((item) => ({
    path: columnPath(item),
    title: item.data.title,
    description: item.data.description,
    lastMod: isoDate(item.data.updatedDate ?? item.data.pubDate),
  }));
}
