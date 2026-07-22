import { Menu, Search, Sun, Moon } from "lucide-react";
import { CATEGORIES } from "../types";
import { useState, useEffect } from "react";

export function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 py-3 max-w-[1200px]">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-6">
            <button className="lg:hidden text-zinc-900 dark:text-white">
              <Menu size={24} />
            </button>
            <div className="font-bold text-2xl tracking-tight shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-lg">T</div>
              <span>TechToday</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6 ml-8">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat}
                  href="#"
                  className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {cat}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="bg-zinc-100 dark:bg-zinc-900 text-sm px-9 py-2 rounded-full focus:ring-2 focus:ring-blue-500 outline-none w-48 transition-all focus:w-64" 
              />
            </div>
            <button className="sm:hidden text-zinc-600 dark:text-zinc-300 hover:text-blue-600">
              <Search size={20} />
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-600 dark:text-zinc-300"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
