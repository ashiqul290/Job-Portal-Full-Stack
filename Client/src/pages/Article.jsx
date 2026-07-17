import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, Clock, Eye, ThumbsUp, MessageSquare, Send, Trash2, ShieldAlert } from "lucide-react";
import { formatDate, readTimeEstimate } from "../utils/helpers";
import Button from "../components/ui/Button";
import API from "../utils/api";
import { articles as mockArticles, categories as mockCategories } from "../data/mockData";

export default function Article() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [user, setUser] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    // Check logged-in user
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const fetchArticleDetails = async () => {
      try {
        setLoading(true);
        // Fetch article by slug
        const res = await API.get(`/articles/${slug}`);
        const articleData = res.data;
        setArticle(articleData);
        setComments(articleData.comments || []);
        
        // Check if user already liked
        if (storedUser) {
          const userId = JSON.parse(storedUser).id || JSON.parse(storedUser)._id;
          if (articleData.likes?.includes(userId)) {
            setLiked(true);
          }
        }

        // Fetch comments explicitly
        try {
          const commentsRes = await API.get(`/comments/article/${articleData._id || articleData.id}`);
          setComments(commentsRes.data);
        } catch (cErr) {
          console.warn("Failed fetching comments from API, fallback to article inline data");
        }

        // Fetch related articles (same category)
        try {
          const catId = typeof articleData.category === "object" ? articleData.category._id || articleData.category.id : articleData.category;
          const relatedRes = await API.get(`/articles?category=${catId}&limit=4`);
          const filtered = (relatedRes.data.articles || relatedRes.data).filter(
            (a) => (a._id || a.id) !== (articleData._id || articleData.id)
          );
          setRelatedArticles(filtered);
        } catch (relErr) {
          console.warn("Failed related articles fetch");
        }
      } catch (err) {
        console.warn("API error fetching article details, falling back to mockData", err);
        const matchedMock = mockArticles.find((a) => a.slug === slug);
        if (matchedMock) {
          setArticle(matchedMock);
          setComments(matchedMock.comments || []);
          const relMock = mockArticles.filter(
            (a) => a.category === matchedMock.category && a.slug !== matchedMock.slug
          );
          setRelatedArticles(relMock);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchArticleDetails();
  }, [slug]);

  const handleLike = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const res = await API.post(`/articles/${article._id || article.id}/like`);
      setLiked(!liked);
      // Update article likes array
      setArticle((prev) => ({
        ...prev,
        likes: res.data.likes || (liked 
          ? prev.likes.filter(id => id !== user.id) 
          : [...prev.likes, user.id]
        )
      }));
    } catch (err) {
      console.error("Like toggle error", err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    if (!newComment.trim()) return;

    try {
      setSubmittingComment(true);
      const res = await API.post("/comments", {
        articleId: article._id || article.id,
        content: newComment.trim(),
      });
      // Append comment
      setComments((prev) => [res.data, ...prev]);
      setNewComment("");
    } catch (err) {
      console.error("Error creating comment", err);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`);
      setComments((prev) => prev.filter((c) => (c._id || c.id) !== commentId));
    } catch (err) {
      console.error("Error deleting comment", err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold">Article not found</h2>
        <Link to="/" className="text-primary hover:underline inline-flex items-center gap-1 mt-4">
          <ArrowLeft size={16} /> Back Home
        </Link>
      </div>
    );
  }

  const categoryName = typeof article.category === "object" ? article.category.name : article.category;
  const categorySlug = typeof article.category === "object" ? article.category.slug : article.category;
  const categoryColor = mockCategories.find(c => c.slug === categorySlug)?.color || "#2563EB";

  const authorName = typeof article.author === "object" ? article.author.name : "Guest Author";
  const authorAvatar = typeof article.author === "object" ? article.author.avatar : null;
  const authorBio = typeof article.author === "object" ? article.author.bio : "Professional writer and contributor.";

  return (
    <div className="animate-fadeIn max-w-4xl mx-auto">
      {/* Back to Home */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft size={14} /> Back to stories
      </Link>

      {/* Article Header */}
      <header className="mb-8">
        <Link
          to={`/category/${categorySlug}`}
          style={{ color: categoryColor }}
          className="text-xs font-bold uppercase tracking-wider hover:underline block mb-3"
        >
          {categoryName}
        </Link>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 tracking-tight">
          {article.title}
        </h1>

        {/* Author info & metadata */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-border">
          <div className="flex items-center gap-3">
            <img
              src={authorAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=random`}
              alt={authorName}
              className="h-11 w-11 rounded-full object-cover border border-border"
            />
            <div>
              <p className="font-semibold text-sm">{authorName}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{formatDate(article.createdAt)}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {readTimeEstimate(article.content)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Eye size={14} /> {article.views || 0} views
            </span>
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
                liked
                  ? "bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-950/20 dark:border-blue-900 dark:text-blue-400"
                  : "bg-white border-border hover:bg-slate-50 dark:bg-slate-900"
              }`}
            >
              <ThumbsUp size={14} className={liked ? "fill-current" : ""} />
              <span>{(article.likes?.length) || 0}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="rounded-3xl overflow-hidden mb-10 aspect-[21/9]">
        <img
          src={article.coverImage || "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=1200&auto=format"}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Body */}
      <article className="prose prose-slate dark:prose-invert max-w-none mb-12 text-slate-800 dark:text-slate-200 leading-relaxed text-base sm:text-lg">
        {/* If content contains html, render dangerously, otherwise render text */}
        {article.content && article.content.includes("<p>") ? (
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        ) : (
          <p className="whitespace-pre-wrap">{article.content}</p>
        )}
      </article>

      {/* Author Bio Card */}
      <section className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-border p-6 mb-16 flex flex-col sm:flex-row gap-5 items-start">
        <img
          src={authorAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=random`}
          alt={authorName}
          className="h-16 w-16 rounded-full object-cover border"
        />
        <div>
          <h4 className="font-bold text-base mb-1">About {authorName}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{authorBio}</p>
        </div>
      </section>

      {/* Comments section */}
      <section className="mb-16 border-t border-border pt-10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          Comments ({comments.length})
        </h3>

        {/* Comment input form */}
        {user ? (
          <form onSubmit={handleCommentSubmit} className="flex gap-4 mb-8 items-start">
            <img
              src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover border"
            />
            <div className="flex-grow">
              <textarea
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 text-sm bg-slate-50 dark:bg-slate-900 border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all"
              />
              <div className="flex justify-end mt-2">
                <Button type="submit" loading={submittingComment} size="sm">
                  <Send size={14} className="mr-1.5" /> Post Comment
                </Button>
              </div>
            </div>
          </form>
        ) : (
          <div className="bg-slate-50 dark:bg-slate-900/30 border border-border rounded-xl p-4 text-center mb-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ShieldAlert size={16} />
            <span>
              Please{" "}
              <Link to="/login" className="text-primary hover:underline font-semibold">
                Sign In
              </Link>{" "}
              to write a comment.
            </span>
          </div>
        )}

        {/* Comments Feed */}
        <div className="flex flex-col gap-6">
          {comments.length === 0 ? (
            <p className="text-sm text-muted-foreground italic text-center py-4">
              No comments yet. Be the first to start the discussion!
            </p>
          ) : (
            comments.map((comment) => {
              const commenterName = comment.user?.name || "Anonymous";
              const commenterAvatar = comment.user?.avatar;
              const isOwnComment = user && (comment.user?._id === user.id || comment.user?.id === user.id);

              return (
                <div key={comment._id || comment.id} className="flex gap-4 items-start group">
                  <img
                    src={commenterAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(commenterName)}&background=random`}
                    alt={commenterName}
                    className="h-9 w-9 rounded-full object-cover border"
                  />
                  <div className="flex-grow bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-border">
                    <div className="flex justify-between items-center mb-1">
                      <h5 className="text-xs font-bold">{commenterName}</h5>
                      <span className="text-[10px] text-muted-foreground">
                        {formatDate(comment.createdAt || comment.date)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {comment.content}
                    </p>
                    {isOwnComment && (
                      <div className="flex justify-end mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleDeleteComment(comment._id || comment.id)}
                          className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Related stories */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-border pt-10">
          <h3 className="text-xl font-bold mb-6">More from InsightInk</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedArticles.map((relArt) => {
              const relCategory = typeof relArt.category === "object" ? relArt.category.name : relArt.category;
              return (
                <div key={relArt.id || relArt._id} className="group flex flex-col">
                  <Link to={`/article/${relArt.slug}`} className="block aspect-video overflow-hidden rounded-xl mb-3">
                    <img
                      src={relArt.coverImage || "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=400&auto=format"}
                      alt={relArt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-350"
                    />
                  </Link>
                  <span className="text-[10px] font-bold uppercase text-primary mb-1 tracking-wider">
                    {relCategory}
                  </span>
                  <h4 className="font-bold text-sm leading-snug group-hover:text-primary dark:group-hover:text-blue-400 line-clamp-2">
                    <Link to={`/article/${relArt.slug}`}>{relArt.title}</Link>
                  </h4>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
