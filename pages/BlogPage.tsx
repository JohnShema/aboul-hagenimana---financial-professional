import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Link } from 'react-router-dom';

const BlogPage: React.FC = () => {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Financial Insights & Blog</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Stay informed with our latest articles on financial planning, investing, and wealth management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="bg-slate-50 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold text-slate-800 mb-3">{post.title}</h2>
                <p className="text-slate-600 flex-grow mb-6">{post.excerpt}</p>
                <div className="mt-auto">
                  <Link to={`/blog/${post.id}`} className="font-semibold text-amber-600 hover:text-amber-700 transition-colors">
                    Read More &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;