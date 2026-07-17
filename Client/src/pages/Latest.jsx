import { useState, useEffect } from "react";
import { Clock, ChevronLeft, ChevronRight } from "lucide-react";
import ArticleCard from "../components/cards/ArticleCard";
import Button from "../components/ui/Button";
import API from "../utils/api";
import { articles as mockArticles } from "../data/mockData";

export default function Latest() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 6;

  useEffect(() => {
    const fetchLatestArticles = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/articles?sort=-createdAt&page=${page}&limit=${limit}`);
        
        if (res.data.articles) {
          setArticles(res.data.articles);
          setTotalPages(res.data.totalPages || 1);
        } else {
          setArticles(res.data);
        }
      } catch (err) {
        console.warn("API error fetching latest, falling back to mockData", err);
        // Sort mock data by date
        const sortedMock = [...mockArticles].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        // Handle mock pagination
        const startIndex = (page - 1) * limit;
        setArticles(sortedMock.slice(startIndex, startIndex + limit));
        setTotalPages(Math.ceil(sortedMock.length / limit));
      } finally {
        setLoading(false);
      }
    };
    fetchLatestArticles();
  }, [page]);

  return (
    <div className="animate-fadeIn">
      {/* Page Header */}
      <div className="mb-10 text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/20 text-primary dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          <Clock size={12} />
          Recently Published
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Latest Publications</h1>
        <p className="text-sm text-muted-foreground">
          Stay up to date with the latest additions to our platform, updated in real time.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {articles.map((article) => (
              <ArticleCard key={article.id || article._id} article={article} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 border-t border-border pt-6">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
              >
                <ChevronLeft size={16} className="mr-1" /> Previous
              </Button>
              <span className="text-xs text-muted-foreground font-semibold">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              >
                Next <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
