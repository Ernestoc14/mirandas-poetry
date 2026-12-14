import { getCollection } from 'astro:content';

export async function getPosts(section?: string) {
  const posts = await getCollection('posts', ({ data }) => !data.draft && (!section || data.section === section));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (p: { id: string; data: { section: string } }) => `/${p.data.section}/${p.id}/`;
