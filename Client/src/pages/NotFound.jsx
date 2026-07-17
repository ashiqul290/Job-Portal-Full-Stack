import { Link } from "react-router";
import { Compass, ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col items-center justify-center p-4 transition-colors duration-200">
      <div className="text-center max-w-md">
        <div className="inline-flex p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-3xl mb-6 border border-red-100 dark:border-red-900/50">
          <Compass className="h-10 w-10 animate-spin-slow" />
        </div>
        <h1 className="text-6xl font-black text-slate-900 dark:text-white tracking-tight mb-2">404</h1>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">Page Not Found</h2>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          The publication or section you are looking for does not exist, has been removed, or is temporarily unavailable.
        </p>
        <Link to="/">
          <Button className="gap-2">
            <ArrowLeft size={16} /> Back to home
          </Button>
        </Link>
      </div>
    </div>
  );
}
