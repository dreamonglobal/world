import type { Post } from '../types/post';

export function PostDate({ post }: { post: Post }) {
  const date = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: post.date.length === 10 ? 'numeric' : undefined,
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <div className="flex flex-wrap gap-x-3 text-sm font-medium text-zinc-300">
      <span className="text-red-400">{post.category}</span>
      <time dateTime={post.date}>{date}</time>
    </div>
  );
}
