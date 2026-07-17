import { Link } from "react-router";
import { Clock, Eye } from "lucide-react";
import { formatDate, readTimeEstimate } from "../../utils/helpers";
import { categories } from "../../data/mockData";

export default function Hero({ article }) {
  if (!article) return null;

  // The API populates category as an object, while mock data uses a slug.
  // Normalize both shapes before rendering so React never receives an object
  // as a child.
  const categorySlug =
    typeof article.category === "object" ? article.category?.slug : article.category;
  const categoryData = categories.find((c) => c.slug === categorySlug);
  const categoryName =
    typeof article.category === "object"
      ? article.category?.name
      : categoryData?.name || categorySlug;
  const categoryColor = categoryData ? categoryData.color : "#2563EB";

  const authorName = typeof article.author === "object" ? article.author.name : "Guest Author";
  const authorAvatar = typeof article.author === "object" ? article.author.avatar : null;

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-3xl overflow-hidden border border-border mb-12 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Cover Image */}
        <div className="lg:col-span-7 h-[300px] sm:h-[400px] overflow-hidden relative">
          <img
            src={article.coverImage || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format"}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <span
            style={{ backgroundColor: categoryColor }}
            className="absolute top-4 left-4 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md"
          >
            Featured: {categoryName}
          </span>
        </div>

        {/* Text Area */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center h-full">
          <h1 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight mb-4 hover:text-primary dark:hover:text-blue-400 transition-colors">
            <Link to={`/article/${article.slug}`}>{article.title}</Link>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base mb-6 line-clamp-4 leading-relaxed">
            {article.summary}
          </p>

          {/* Author info */}
          <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
            <div className="flex items-center gap-3">
              <img
                src={authorAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=random`}
                alt={authorName}
                className="h-10 w-10 rounded-full border border-border object-cover"
              />
              <div>
                <p className="font-semibold text-sm">{authorName}</p>
                <p className="text-xs text-muted-foreground">{formatDate(article.createdAt)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {readTimeEstimate(article.content)}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye size={14} />
                {article.views || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
