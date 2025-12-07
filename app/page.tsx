import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Free Reuse Marketplace & Freecycling Guide UK",
  description: "Discover the best free reuse marketplaces in the UK. Learn about freecycling, free electronics, furniture, and more. Your guide to sustainable living through free trade.",
  openGraph: {
    title: "Free Reuse Marketplace & Freecycling Guide UK",
    description: "Discover the best free reuse marketplaces in the UK. Learn about freecycling, free electronics, furniture, and more.",
  },
};

const blogPosts = [
  {
    slug: "free-electronics-near-me",
    title: "Free Electronics Near Me: Your Complete Guide to Finding Free Tech in the UK",
    description: "Discover where to find free electronics near you in the UK. Learn about the best platforms and tips for getting free tech items through freecycling.",
    keywords: "free electronics near me, free tech UK, free electronics freecycle",
    imagePath: "/images/electronic.jpg",
  },
  {
    slug: "free-reuse-marketplace",
    title: "Free Reuse Marketplace: The Ultimate Guide to Sustainable Trading in the UK",
    description: "Explore the best free reuse marketplaces in the UK. Find out how to give and receive items for free while helping the environment.",
    keywords: "free reuse marketplace, free trade UK, sustainable marketplace",
    imagePath: "/images/esya-paylasma.png",
  },
  {
    slug: "freecycle-near-me",
    title: "Freecycle Near Me: How to Find and Join Your Local Freecycling Community",
    description: "Learn how to find freecycle groups near you in the UK. Get tips on joining local communities and making the most of freecycling.",
    keywords: "freecycle near me, local freecycle, freecycle groups UK",
    imagePath: "/images/aa.jpeg",
  },
  {
    slug: "trade-websites-uk-free",
    title: "Trade Websites UK Free: Best Platforms & Apps for Free Item Exchange",
    description: "Discover the top free trade websites and mobile apps in the UK. Compare platforms and find the best one for your freecycling needs.",
    keywords: "trade websites uk free, free trade platforms, UK free exchange, freecycling apps, free trade mobile apps",
    imagePath: "/images/best-platforms-apps-free-item-exchange.png",
  },
  {
    slug: "freecycling-near-me",
    title: "Freecycling Near Me: A Beginner's Guide to Free Item Exchange",
    description: "Everything you need to know about freecycling near you. Learn how to start freecycling and find items in your local area.",
    keywords: "freecycling near me, freecycling guide, local freecycling",
  },
  {
    slug: "freecycle-furniture-near-me",
    title: "Freecycle Furniture Near Me: How to Get Free Furniture in the UK",
    description: "Find free furniture near you through freecycling. Learn the best tips and platforms for getting quality furniture for free.",
    keywords: "freecycle furniture near me, free furniture UK, free furniture freecycle",
    imagePath: "/images/ss.jpg",
  },
];

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Your Guide to Free Reuse & Freecycling in the UK
            </h1>
            <p className="text-xl md:text-2xl text-green-50 mb-8 leading-relaxed">
              Discover the best platforms, tips, and strategies for finding free electronics, furniture, and more. 
              Join the sustainable living movement today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://reloopcycle.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Start Freecycling Now →
              </a>
              <Link
                href="/blog"
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all"
              >
                Browse Articles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Latest Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Expert guides and tips to help you make the most of freecycling and sustainable living
            </p>
          </div>
          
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
                        {index === 0 ? 'Featured' : 'Guide'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors">
                      {post.title}
                    </h3>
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
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Lifestyle?
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Join thousands of eco-conscious individuals across the UK who are saving money, reducing waste, 
            and building stronger communities through freecycling.
          </p>
          <a
            href="https://reloopcycle.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-green-600 transition-all shadow-2xl hover:shadow-green-500/50 transform hover:scale-105"
          >
            Join ReloopCycle Today →
          </a>
          <p className="mt-6 text-gray-400 text-sm">
            Free to join • No fees • Instant access
          </p>
        </div>
      </section>
    </div>
  );
}
