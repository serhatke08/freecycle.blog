import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Freecycle Blog
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Your comprehensive guide to free reuse marketplaces and sustainable living in the UK. 
              Join the movement and make a difference.
            </p>
            <a
              href="https://reloopcycle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Start Freecycling →
            </a>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Navigation</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">All Articles</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-white">Resources</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="https://reloopcycle.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  ReloopCycle.com
                </a>
              </li>
              <li>
                <a href="https://freecycle.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Freecycle.org
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Freecycle Blog. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Made with ♻️ for sustainable living</p>
        </div>
      </div>
    </footer>
  );
}

