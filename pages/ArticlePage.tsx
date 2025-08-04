import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const ArticlePage: React.FC = () => {
  const { articleId } = useParams<{ articleId: string }>();
  const article = BLOG_POSTS.find(post => post.id === Number(articleId));

  if (!article) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-4xl font-bold text-slate-900">Article Not Found</h1>
        <p className="mt-4 text-lg text-slate-600">The article you are looking for does not exist.</p>
        <Link to="/blog" className="mt-8 inline-block bg-amber-500 text-slate-900 hover:bg-amber-600 font-bold py-3 px-8 rounded-lg transition-colors duration-300">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <article>
          <header className="mb-8">
            <Link to="/blog" className="text-amber-600 hover:text-amber-700 font-semibold mb-4 inline-block">&larr; Back to All Articles</Link>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{article.title}</h1>
            <p className="text-slate-500 text-base">Published on {article.publishedDate}</p>
          </header>

          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg mb-12" 
          />

          <div className="text-lg text-slate-700 space-y-6">
             {article.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};

export default ArticlePage;