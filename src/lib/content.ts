// Shared content queries, so every page sorts and filters the same way.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

/** All projects, sorted by their `order` field. */
export async function getProjects(): Promise<Project[]> {
  // getCollection returns a Promise, so it needs `await`.
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Published posts, newest first. Drafts show in `npm run dev` only. */
export async function getPosts(): Promise<Post[]> {
  // The second argument filters entries. import.meta.env.PROD is true during `astro build`.
  const posts = await getCollection('blog', (post) => !(import.meta.env.PROD && post.data.draft));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
