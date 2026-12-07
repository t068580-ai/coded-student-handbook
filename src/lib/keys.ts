/** Shared (server + client) key for a lesson in the progress store. */
export const lessonKey = (week: number, slug: string) => `${week}/${slug}`;
