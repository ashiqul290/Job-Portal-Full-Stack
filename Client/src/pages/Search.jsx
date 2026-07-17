import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router";
import { Search as SearchIcon, ArrowLeft, BookOpen } from "lucide-react";
import ArticleCard from "../components/cards/ArticleCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import API from "../utils/api";
import { articles as mockArticles } from "../data/mockData";

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchInput, setSearchInput] = useState(query);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSearchInput(query);

    const performSearch = async () => {
      if (!query.trim()) {
        setArticles([]);
        return;
      }

      try {
        setLoading(true);
        // Call search endpoint
        const res = await API.get(`/articles?search=${encodeURIComponent(query.trim())}`);
        setArticles(res.data.articles || res.data);
      } catch (err) {
        console.warn("Search API failed, matching locally against mockArticles", err);
        const lowerQuery = query.toLowerCase();
        const results = mockArticles.filter(
          (a) =>
            a.title.toLowerCase().includes(lowerQuery) ||
            a.summary.toLowerCase().includes(lowerQuery) ||
            a.content.toLowerCase().includes(lowerQuery)
        );
        setArticles(results);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams({ q: searchInput.trim() });
  };

  return (
    <div className="animate-fadeIn max-w-4xl mx-auto">
      {/* Back button */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft size={14} /> Back to stories
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight mb-6">Search Articles</h1>
        
        {/* Search input Form */}
        <form onSubmit={handleSubmit} className="flex gap-2.5 items-end bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-border">
          <Input
            placeholder="Search by keywords, title, or authors..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit">
            <SearchIcon size={16} className="mr-1.5" /> Search
          </Button>
        </form>
      </div>

      {/* Results Header */}
      {query && (
        <p className="text-sm text-muted-foreground mb-6">
          Showing results for <span className="font-semibold text-foreground">"{query}"</span> ({articles.length} found)
        </p>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          {articles.length === 0 ? (
            query ? (
              <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/50 border border-border rounded-2xl">
                <BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-bold text-lg mb-1">No matches found</h3>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  We couldn't find any articles matching your search query. Try checking for typos or using broader keywords.
                </p>
              </div>
            ) : (
              <div className="text-center py-12 text-sm text-muted-foreground italic">
                Enter a search query above to explore our publications.
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id || article._id} article={article} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
