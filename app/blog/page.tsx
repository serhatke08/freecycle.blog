import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Blog - Free Reuse Marketplace & Freecycling Articles",
  description: "Read our latest articles about freecycling, free reuse marketplaces, and sustainable living in the UK.",
  openGraph: {
    title: "Blog - Free Reuse Marketplace & Freecycling Articles",
    description: "Read our latest articles about freecycling, free reuse marketplaces, and sustainable living in the UK.",
  },
};

const blogPosts = [
  {
    slug: "free-electronics-near-me",
    title: "Free Electronics Near Me: Your Complete Guide to Finding Free Tech in the UK",
    description: "Discover where to find free electronics near you in the UK. Learn about the best platforms and tips for getting free tech items through freecycling.",
    imagePath: "/images/electronic.jpg",
  },
  {
    slug: "free-reuse-marketplace",
    title: "Free Reuse Marketplace: The Ultimate Guide to Sustainable Trading in the UK",
    description: "Explore the best free reuse marketplaces in the UK. Find out how to give and receive items for free while helping the environment.",
    imagePath: "/images/esya-paylasma.png",
  },
  {
    slug: "freecycle-near-me",
    title: "Freecycle Near Me: How to Find and Join Your Local Freecycling Community",
    description: "Learn how to find freecycle groups near you in the UK. Get tips on joining local communities and making the most of freecycling.",
    imagePath: "/images/aa.jpeg",
  },
  {
    slug: "trade-websites-uk-free",
    title: "Trade Websites UK Free: Best Platforms & Apps for Free Item Exchange",
    description: "Discover the top free trade websites and mobile apps in the UK. Compare platforms and find the best one for your freecycling needs.",
    imagePath: "/images/best-platforms-apps-free-item-exchange.png",
  },
  {
    slug: "freecycling-near-me",
    title: "Freecycling Near Me: A Beginner's Guide to Free Item Exchange",
    description: "Everything you need to know about freecycling near you. Learn how to start freecycling and find items in your local area.",
  },
  {
    slug: "freecycle-furniture-near-me",
    title: "Freecycle Furniture Near Me: How to Get Free Furniture in the UK",
    description: "Find free furniture near you through freecycling. Learn the best tips and platforms for getting quality furniture for free.",
    imagePath: "/images/ss.jpg",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            All Articles
          </h1>
          <p className="text-xl text-green-50 max-w-3xl">
            Comprehensive guides to freecycling, free reuse marketplaces, and sustainable living in the UK
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group"
            >
              <article className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col transform hover:-translate-y-2">
                {/* Image */}
                <div className="h-48 relative overflow-hidden bg-gradient-to-br from-green-400 to-emerald-500">
                  {post.imagePath ? (
                    <>
                      <Image
                        src={post.imagePath}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <span className="inline-block bg-white/90 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      Article {index + 1}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                    {post.description}
                  </p>
                  <div className="flex items-center text-green-600 font-semibold group-hover:text-green-700 transition-colors">
                    <span>Read article</span>
                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

