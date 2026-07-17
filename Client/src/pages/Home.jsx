import { useState, useEffect } from "react";
import { Link } from "react-router";
import { TrendingUp, ArrowRight, Grid, LayoutGrid } from "lucide-react";
import Hero from "../components/home/Hero";
import ArticleCard from "../components/cards/ArticleCard";
import CategoryCard from "../components/cards/CategoryCard";
import Newsletter from "../components/home/Newsletter";
import API from "../utils/api";
import { articles as mockArticles, categories as mockCategories } from "../data/mockData";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Try requesting from server
        const [artRes, catRes] = await Promise.all([
          API.get("/articles?limit=10"),
          API.get("/categories"),
        ]);
        setArticles(artRes.data.articles || artRes.data);
        setCategories(catRes.data.categories || catRes.data);
      } catch (err) {
        console.warn("Backend API not available yet, falling back to mockData.", err);
        setArticles(mockArticles);
        setCategories(mockCategories);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
        <p className="text-sm text-muted-foreground">Loading publications...</p>
      </div>
    );
  }

  // Segment articles
  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const trendingArticles = articles.filter((a) => a.trending).slice(0, 4);
  const latestArticles = articles.slice(0, 6);

  return (
    <div className="animate-fadeIn">
      {/* Featured Hero Banner */}
      {featuredArticle && <Hero article={featuredArticle} />}

      {/* Categories Grid */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <LayoutGrid className="h-5 w-5 text-primary" />
            Explore Topics
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id || category._id} category={category} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Feed: Latest Articles */}
        <section className="lg:col-span-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold tracking-tight">Latest Stories</h2>
            <Link
              to="/latest"
              className="text-xs font-semibold text-primary hover:text-blue-700 flex items-center gap-1"
            >
              See all
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id || article._id} article={article} />
            ))}
          </div>
        </section>

        {/* Sidebar Feed: Trending Articles */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Trending
              </h2>
              <Link
                to="/trending"
                className="text-xs font-semibold text-primary hover:text-blue-700 flex items-center gap-1"
              >
                See all
                <ArrowRight size={14} />
              </Link>
            </div>
            
            <div className="flex flex-col gap-5 bg-slate-50 dark:bg-slate-900/40 p-6 rounded-3xl border border-border">
              {trendingArticles.map((article, idx) => (
                <div key={article.id || article._id} className="flex gap-4 items-start group">
                  <span className="text-3xl font-extrabold text-slate-200 dark:text-slate-800 tracking-tight leading-none">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-bold text-sm mb-1 line-clamp-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">
                      <Link to={`/article/${article.slug}`}>{article.title}</Link>
                    </h4>
                    <p className="text-[10px] text-muted-foreground">
                      By {typeof article.author === "object" ? article.author.name : "Guest"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Newsletter Block */}
      <Newsletter />
    </div>
  );
}
