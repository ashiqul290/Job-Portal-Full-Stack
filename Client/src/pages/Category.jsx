import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, BookOpen } from "lucide-react";
import ArticleCard from "../components/cards/ArticleCard";
import API from "../utils/api";
import { articles as mockArticles, categories as mockCategories } from "../data/mockData";

export default function Category() {
  const { slug } = useParams();
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryArticles = async () => {
      try {
        setLoading(true);
        // Get category info
        const catRes = await API.get(`/categories/${slug}`);
        const categoryData = catRes.data;
        setCategory(categoryData);

        // Get articles by category ID
        const artRes = await API.get(`/articles?category=${categoryData._id || categoryData.id}`);
        setArticles(artRes.data.articles || artRes.data);
      } catch (err) {
        console.warn("API error fetching category, falling back to mockData", err);
        // Mock fallback
        const mockCat = mockCategories.find((c) => c.slug === slug);
        setCategory(mockCat);
        const filteredMock = mockArticles.filter(
          (a) => a.category === slug || (a.category && a.category.slug === slug)
        );
        setArticles(filteredMock);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryArticles();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold">Category not found</h2>
        <Link to="/" className="text-primary hover:underline inline-flex items-center gap-1 mt-4">
          <ArrowLeft size={16} /> Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      {/* Back button */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft size={14} /> Back to topics
      </Link>

      {/* Category Header */}
      <div className="bg-slate-50 dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-border mb-10 relative overflow-hidden">
        <span
          style={{ backgroundColor: category.color || "#2563EB" }}
          className="absolute top-0 left-0 w-2.5 h-full"
        />
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight">
          {category.name}
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm sm:text-base leading-relaxed">
          {category.description || `Browse all stories in the ${category.name} section.`}
        </p>
      </div>

      {/* Articles Grid */}
      {articles.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/50 border border-border rounded-2xl">
          <BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-bold text-lg mb-1">No articles found</h3>
          <p className="text-xs text-muted-foreground">
            There are currently no published articles in this category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id || article._id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
