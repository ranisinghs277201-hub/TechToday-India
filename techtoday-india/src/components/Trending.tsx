import { Article } from "../types";

interface TrendingProps {
  stories: Article[];
}

export function Trending({ stories }: TrendingProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
          Trending Now
        </h2>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        {stories.map((story, index) => (
          <article key={story.id} className="group cursor-pointer flex gap-4 items-start">
            <div className="text-2xl font-bold text-zinc-200 dark:text-zinc-800">
              {String(index + 1).padStart(2, '0')}
            </div>
            <div className="flex-1 pt-1">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 leading-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                {story.headline}
              </h3>
              <div className="text-xs text-zinc-500 flex items-center gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-medium">{story.category}</span>
                <span>&bull;</span>
                <span>{story.timestamp}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="font-bold text-zinc-900 dark:text-white mb-2">Weekly Digest</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">Get the best tech stories delivered to your inbox.</p>
        <input 
          type="email" 
          placeholder="Email address" 
          className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2 text-sm mb-3 outline-none focus:border-blue-500" 
        />
        <button className="w-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold rounded-lg px-4 py-2 text-sm hover:opacity-90 transition-opacity">
          Subscribe
        </button>
      </div>
    </div>
  );
}
