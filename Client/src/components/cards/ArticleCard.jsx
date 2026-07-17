import { Link } from "react-router";
import { Eye, Clock, ThumbsUp } from "lucide-react";
import { formatDate, readTimeEstimate } from "../../utils/helpers";
import { categories } from "../../data/mockData";

export default function ArticleCard({ article }) {
  if (!article) return null;

  // Find category color
  const categoryData = categories.find(
    (c) => c.slug === article.category || (article.category && c.id === article.category.id) || (article.category && c.slug === article.category.slug)
  );
  
  const categoryName = typeof article.category === "object" ? article.category.name : (categoryData ? categoryData.name : article.category);
  const categorySlug = typeof article.category === "object" ? article.category.slug : (categoryData ? categoryData.slug : article.category);
  const categoryColor = categoryData ? categoryData.color : "#3B82F6";

  const authorName = typeof article.author === "object" ? article.author.name : "Guest Author";
  const authorAvatar = typeof article.author === "object" ? article.author.avatar : null;

  return (
    <article className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      {/* Cover Image */}
      <Link to={`/article/${article.slug}`} className="block overflow-hidden aspect-video relative">
        <img
          src={article.coverImage || "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=600&auto=format"}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Category Badge overlay */}
        <span
          style={{ backgroundColor: categoryColor }}
          className="absolute top-3 left-3 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm"
        >
          {categoryName}
        </span>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-lg mb-2 line-clamp-2 leading-tight group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
          <Link to={`/article/${article.slug}`}>{article.title}</Link>
        </h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">
          {article.summary}
        </p>

        {/* Author & Meta */}
        <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
          <div className="flex items-center gap-2">
            <img
              src={authorAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=random`}
              alt={authorName}
              className="h-8 w-8 rounded-full border border-border object-cover"
            />
            <div>
              <p className="text-xs font-semibold">{authorName}</p>
              <p className="text-[10px] text-muted-foreground">{formatDate(article.createdAt)}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {readTimeEstimate(article.content)}
            </span>
            <span className="flex items-center gap-1">
              <Eye size={12} />
              {article.views || 0}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
