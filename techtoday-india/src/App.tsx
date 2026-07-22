import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Trending } from "./components/Trending";
import { NewsGrid } from "./components/NewsGrid";
import { VideoSection } from "./components/VideoSection";
import { Footer } from "./components/Footer";
import { LEAD_STORY, TRENDING_STORIES, SECONDARY_STORIES, TOP_VIDEOS } from "./data";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-300 flex flex-col overflow-x-hidden">
      <Header />

      <main className="flex-1 flex flex-col max-w-[1200px] w-full mx-auto px-4 py-8 lg:py-12">
        {/* The "One Thing" - Main Feature */}
        <div className="mb-12 lg:mb-16">
          <Hero article={LEAD_STORY} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-zinc-200 dark:border-zinc-800">
          {/* Secondary Stories Grid */}
          <div className="lg:col-span-8">
            <NewsGrid stories={SECONDARY_STORIES} />
          </div>

          {/* Sidebar (Trending & Newsletter) */}
          <div className="lg:col-span-4">
            <Trending stories={TRENDING_STORIES} />
          </div>
        </div>
      </main>

      {/* Video Section */}
      <VideoSection videos={TOP_VIDEOS} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
