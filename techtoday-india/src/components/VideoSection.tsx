import { Video } from "../types";

interface VideoSectionProps {
  videos: Video[];
}

export function VideoSection({ videos }: VideoSectionProps) {
  return (
    <section className="bg-zinc-50 dark:bg-zinc-900/50 py-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Featured Videos
          </h2>
          <button className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors">
            View Channel &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div key={video.id} className="flex flex-col group">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 mb-3 border border-zinc-200 dark:border-zinc-800">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1 block">
                {video.category}
              </span>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 leading-snug line-clamp-2">
                {video.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
