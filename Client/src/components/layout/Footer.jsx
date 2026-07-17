import { useState } from "react";
import { Link } from "react-router";
import { BookOpen, Send, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // Newsletter placeholder
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-border transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <BookOpen className="h-6 w-6 text-primary dark:text-blue-400" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-300">
                InsightInk
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Discover stories, thinking, and expertise from writers on any device. Learn and grow everyday.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-muted-foreground hover:text-foreground">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-muted-foreground hover:text-foreground">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-muted-foreground hover:text-foreground">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <Link to="/latest" className="hover:text-foreground">Latest Articles</Link>
              <Link to="/trending" className="hover:text-foreground">Trending Posts</Link>
              <Link to="/about" className="hover:text-foreground">About Editorial</Link>
              <Link to="/contact" className="hover:text-foreground">Contact Us</Link>
            </div>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Categories</h4>
            <div className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <Link to="/category/technology" className="hover:text-foreground">Technology</Link>
              <Link to="/category/business" className="hover:text-foreground">Business</Link>
              <Link to="/category/lifestyle" className="hover:text-foreground">Lifestyle</Link>
              <Link to="/category/health" className="hover:text-foreground">Health</Link>
              <Link to="/category/design" className="hover:text-foreground">Design</Link>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get the latest publications sent straight to your inbox.
            </p>
            {subscribed ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl text-xs">
                Thanks for subscribing! Keep an eye on your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-primary text-white hover:bg-blue-700 rounded-xl transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© 2026 InsightInk. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
