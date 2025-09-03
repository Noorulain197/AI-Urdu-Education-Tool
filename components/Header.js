import { BookOpenText } from "lucide-react"; // icon library

export default function Header() {
  return (
    <header className="w-full py-4 bg-gradient-to-r from-indigo-500/90 to-purple-600/90 backdrop-blur sticky top-0 z-10 shadow-md">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
        {/* Left Side: Logo + Title */}
        <div className="flex items-center gap-3">
          <BookOpenText className="w-8 h-8 text-white" />
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              AI Urdu Education Tool
            </h1>
            <p className="text-xs text-purple-100 hidden sm:block">
              Learn smarter. Grow stronger. 🚀
            </p>
          </div>
        </div>

        {/* Right Side: Action Button */}
        <a
          href="https://github.com/Noorulain197"
          className="hidden sm:inline-block px-4 py-2 rounded-xl bg-white/90 text-indigo-700 font-medium shadow hover:bg-white transition"
          target="_blank"
          rel="noreferrer"
        >
          ⭐ GitHub
        </a>
      </div>
    </header>
  );
}
