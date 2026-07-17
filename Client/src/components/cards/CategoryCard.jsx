import { Link } from "react-router";

export default function CategoryCard({ category }) {
  if (!category) return null;

  return (
    <Link
      to={`/category/${category.slug}`}
      className="block group bg-white dark:bg-slate-900 border border-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-transparent transition-all duration-300 relative overflow-hidden"
    >
      {/* Accent strip on hover */}
      <span
        style={{ backgroundColor: category.color }}
        className="absolute top-0 left-0 w-full h-1 group-hover:h-1.5 transition-all"
      />

      <h3
        style={{ color: category.color }}
        className="font-bold text-lg mb-2 tracking-tight group-hover:scale-[1.01] origin-left transition-transform"
      >
        {category.name}
      </h3>
      <p className="text-sm text-muted-foreground line-clamp-2">
        {category.description}
      </p>
    </Link>
  );
}
