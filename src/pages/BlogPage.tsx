import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  User,
  ArrowRight,
  Search,
  X,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import type { BlogPost } from '../data/blog';

interface BlogPageProps {
  onOpenDemoModal: (productName?: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenDemoModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories = ['All', 'Buyer Guide', 'Water Science', 'Ionizer Insights', 'Maintenance'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 bg-transparent">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <BookOpen className="w-3.5 h-3.5 text-sky-600" />
          <span>MIZUQI Knowledge Journal</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          Water Science, Guides &amp; Insights
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Clear, engineering-led articles on UV disinfection, Reverse Osmosis, alkaline electrolysis, and maintaining pure water in Indian homes.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-200 focus:border-sky-500 text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200 space-y-3">
          <p className="text-slate-700 font-semibold">No articles match your search.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-sky-700 underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Featured Article */}
          {featuredPost && (
            <div
              onClick={() => setActivePost(featuredPost)}
              className="cursor-pointer group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-sky-200 transition-all"
            >
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-slate-100 overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-bold">
                      Featured &bull; {featuredPost.category}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span className="text-slate-500">{featuredPost.date}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950 group-hover:text-sky-700 transition-colors leading-snug">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{featuredPost.excerpt}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <User className="w-3.5 h-3.5 text-sky-600" />
                    <span className="font-semibold text-slate-800">{featuredPost.author}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Remaining Articles Grid */}
          {remainingPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => setActivePost(post)}
                  className="cursor-pointer group flex flex-col justify-between rounded-2xl overflow-hidden border border-slate-200 bg-white hover:shadow-lg hover:border-sky-200 transition-all"
                >
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-semibold border border-sky-100">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-sky-950 group-hover:text-sky-700 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{post.date}</span>
                    <span className="font-bold text-sky-700 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Article Reader Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                {activePost.category} &bull; {activePost.readTime}
              </span>
              <button
                onClick={() => setActivePost(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-600"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950 leading-tight">
                  {activePost.title}
                </h2>
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-slate-700">{activePost.author}</span>
                  <span>&bull;</span>
                  <span>{activePost.authorRole}</span>
                  <span>&bull;</span>
                  <span>{activePost.date}</span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                {activePost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 space-y-3">
                <h4 className="text-sm font-bold text-sky-950">Key Takeaways</h4>
                <ul className="space-y-2">
                  {activePost.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                <span className="text-xs text-slate-500">
                  Want a free TDS &amp; pH check for your home?
                </span>
                <button
                  onClick={() => {
                    setActivePost(null);
                    onOpenDemoModal();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Book Free Water Test
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
