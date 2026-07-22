import { Article } from "../types";

interface HeroProps {
  article: Article;
}

export function Hero({ article }: HeroProps) {
  return (
    <article className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center w-full">
      <div className="w-full lg:w-[60%] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800">
        <div className="aspect-video w-full relative">
          {article.videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${article.videoId}`}
              title="Video player"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <img
              src={article.imageUrl}
              alt={article.headline}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </div>

      <div className="w-full lg:w-[40%] flex flex-col justify-center py-4">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold tracking-wide uppercase">
            {article.category}
          </span>
          <span className="text-zinc-400 text-sm">
            &bull; {article.timestamp}
          </span>
        </div>

        <h1 className="text-3xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-6 leading-tight tracking-tight">
          {article.headline}
        </h1>

        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
          {article.summary}
        </p>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
            TD
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">Tech Desk</div>
            <div className="text-xs text-zinc-500">Source: {article.source}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
