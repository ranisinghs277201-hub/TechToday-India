import { Article } from "../types";

interface NewsGridProps {
  stories: Article[];
}

export function NewsGrid({ stories }: NewsGridProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
          Latest Articles
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {stories.map((story) => (
          <article key={story.id} className="group cursor-pointer flex flex-col">
            {story.imageUrl && (
              <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900 mb-4 border border-zinc-200 dark:border-zinc-800">
                <img
                  src={story.imageUrl}
                  alt={story.headline}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}

            <div className="flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  {story.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {story.headline}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2 leading-relaxed">
                {story.summary}
              </p>

              <div className="mt-auto pt-4 flex items-center text-xs text-zinc-500 gap-2">
                <span className="font-medium text-zinc-700 dark:text-zinc-300">{story.source}</span>
                <span>&bull;</span>
                <span>{story.timestamp}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button className="px-6 py-2 rounded-full border border-zinc-300 dark:border-zinc-700 text-sm font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
          Show More Articles
        </button>
      </div>
    </div>
  );
}
