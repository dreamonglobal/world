import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { PostDate } from '../components/PostDate';
import { NotFound } from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = __POSTS__.find((item) => item.slug === slug);
  if (!post) return <NotFound />;

  return (
    <div className="wrap page max-w-5xl">
      <Link to="/blog" className="text-link mb-10">
        <ArrowLeft size={18} /> All stories
      </Link>
      <article>
        <PostDate post={post} />
        <h1 className="mb-9 mt-4 text-3xl font-bold tracking-tight sm:text-5xl sm:leading-tight">
          {post.title}
        </h1>
        <img src={post.image} alt="" className="mb-12 aspect-[2/1] w-full rounded-2xl object-cover" />
        <div className="prose prose-invert mx-auto sm:prose-lg prose-a:text-red-300 prose-img:rounded-xl story">
          <ReactMarkdown
            components={{
              img: ({ src, alt }) => <img src={src} alt={alt ?? ''} loading="lazy" className="w-full" />,
              a: ({ href, children }) =>
                href?.startsWith('/') ? (
                  <Link to={href}>{children}</Link>
                ) : (
                  <a href={href}>{children}</a>
                ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
      <div className="mx-auto mt-12 max-w-2xl border-t border-zinc-700 pt-8">
        <Link className="text-link" to="/missions">
          Explore mission trips <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
