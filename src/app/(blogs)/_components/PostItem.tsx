import Link from 'next/link';
import PostMeta from '@/app/(blogs)/_components/PostMeta';
import { Pin } from '@/components/icons';
import type { PostMetadata } from '../../../../scripts/types';

export default function PostItem({
  postMetadata,
  /** 仅在 /posts 列表展示置顶标识，标签/分类页不显示 */
  pinned = false,
}: {
  postMetadata: PostMetadata;
  pinned?: boolean;
}) {
  const { title, slug, date, summary, category, tags } = postMetadata;

  return (
    <article className="py-5 ">
      <div className="flex items-center gap-2">
        <Link href={`/posts/${slug}`} className="block space-y-2 group">
          <h2 className="font-bold text-lg xl:text-xl group-hover:underline underline-offset-4 transition-colors">
            {title}
          </h2>
        </Link>
        {pinned && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-1.5 py-0.5 text-xs text-secondary">
            <Pin size={11} />
            置顶
          </span>
        )}
      </div>
      {summary && (
        <p className="text-sm text-secondary line-clamp-2 leading-relaxed mt-1 max-w-5/6">
          {summary}
        </p>
      )}

      <div className="mt-2">
        <PostMeta date={date} category={category} tags={tags} compact />
      </div>
    </article>
  );
}
