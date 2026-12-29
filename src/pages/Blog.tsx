import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PostDate } from '../components/PostDate';

export function Blog() {
  return (
    <div className="wrap page">
      <h1 className="page-title mb-10">Stories from the field</h1>
      <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {__POSTS__.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="group">
            <article>
              <img
                src={post.image}
                alt=""
                loading="lazy"
                className="mb-6 aspect-[1.6] w-full rounded-xl object-cover"
              />
              <PostDate post={post} />
              <h2 className="mb-3 mt-3 text-2xl font-bold group-hover:underline">{post.title}</h2>
              <p className="leading-relaxed text-zinc-300">{post.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-red-400">
                Read story <ArrowRight size={18} />
              </span>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
