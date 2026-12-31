import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange?: (category: string) => void;
  getCategoryHref?: (category: string) => string;
  // Names shown instead of the Arabic categories, keyed by Arabic category.
  labels?: Record<string, string>;
  navLabel?: string;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  getCategoryHref,
  labels,
  navLabel = "تصنيفات الخطوط",
}: CategoryFilterProps) {
  const { data: summary } = useQuery<{ total: number; listed: Record<string, number> }>({ queryKey: ["/api/home-summary"] });
  const count = (category: string) => (category === "الكل" ? summary?.total : summary?.listed?.[category]);
  // The width is reserved, so the row does not move when the numbers arrive.
  const renderCount = (category: string) => (
    <span className="ms-2 inline-block min-w-[3ch] text-center text-xs tabular-nums opacity-70">{count(category)}</span>
  );
  const renderItem = (category: string, label: string, testId: string) => {
    const variant = selectedCategory === category ? "default" : "outline";
    const className = "h-10 md:h-9 px-4 text-sm whitespace-nowrap shrink-0";

    if (getCategoryHref) {
      return (
        <Button
          key={category}
          asChild
          variant={variant}
          size="sm"
          className={className}
        >
          <Link
            href={getCategoryHref(category)}
            aria-current={selectedCategory === category ? "page" : undefined}
            data-testid={testId}
          >
            {label}
            {renderCount(category)}
          </Link>
        </Button>
      );
    }

    return (
      <Button
        key={category}
        variant={variant}
        size="sm"
        className={className}
        onClick={() => onCategoryChange?.(category)}
        data-testid={testId}
      >
        {label}
        {renderCount(category)}
      </Button>
    );
  };

  return (
    <nav aria-label={navLabel} className="border-b bg-background">
      <div className="container mx-auto px-3 md:px-4 py-2 md:py-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {renderItem("الكل", labels?.["الكل"] ?? "الكل", "button-category-all")}
          {categories.map((category) =>
            renderItem(category, labels?.[category] ?? category, `button-category-${category}`)
          )}
        </div>
      </div>
    </nav>
  );
}
