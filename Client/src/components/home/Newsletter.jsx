import { useState } from "react";
import { Mail, Sparkles } from "lucide-react";
import Button from "../ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSubscribed(true);
        setEmail("");
      }, 1000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-950 dark:to-indigo-950 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden my-16 shadow-lg border border-primary/20">
      {/* Decorative stars */}
      <Sparkles className="absolute top-6 left-6 h-8 w-8 text-blue-200/20 animate-pulse" />
      <Sparkles className="absolute bottom-6 right-6 h-6 w-6 text-indigo-200/20 animate-pulse delay-75" />

      <div className="max-w-2xl mx-auto relative z-10">
        <span className="bg-white/10 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full inline-block mb-4">
          Newsletter
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4 tracking-tight">
          Get weekly curated articles directly in your inbox
        </h2>
        <p className="text-blue-100 text-sm sm:text-base mb-8 max-w-lg mx-auto">
          No spam, no notifications. Only highly practical posts on technology, business development, and modern lifestyle.
        </p>

        {subscribed ? (
          <div className="bg-white/10 border border-white/20 p-4 rounded-2xl text-sm font-semibold max-w-md mx-auto">
            🎉 You have subscribed successfully! Check your inbox soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-grow relative">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-sm text-foreground bg-white dark:bg-slate-900 border-none rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
            </div>
            <Button
              type="submit"
              variant="secondary"
              loading={loading}
              className="bg-white text-primary hover:bg-slate-50 dark:bg-slate-800 dark:text-white"
            >
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
