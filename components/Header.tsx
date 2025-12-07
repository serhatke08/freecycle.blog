import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="group">
            <span className="text-3xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Freecycle Blog
            </span>
            <span className="block text-xs text-gray-500 font-normal mt-0.5">Sustainable Living Guide</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors font-medium text-sm uppercase tracking-wide">
              Home
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-green-600 transition-colors font-medium text-sm uppercase tracking-wide">
              Articles
            </Link>
            <a
              href="https://reloopcycle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-green-700 transition-all shadow-md hover:shadow-lg"
            >
              Get Started
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

