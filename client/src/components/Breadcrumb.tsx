import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dir?: "rtl" | "ltr";
}

export function Breadcrumb({ items, dir = "rtl" }: BreadcrumbProps) {
  const Chevron = dir === "rtl" ? ChevronLeft : ChevronRight;
  return (
    <nav aria-label="breadcrumb" className="border-b bg-background">
      <div className="container mx-auto px-3 md:px-4 py-2">
        <ol className="flex min-w-0 items-center gap-1 md:gap-2 text-xs md:text-sm" dir={dir}>
          {items.map((item, index) => (
            <li key={index} className="flex min-w-0 items-center gap-1 md:gap-2">
              <Link 
                href={item.href}
                className="text-foreground hover:text-muted-foreground transition-colors truncate"
                data-testid={`breadcrumb-link-${index}`}
              >
                {item.label}
              </Link>
              {index < items.length - 1 && (
                <Chevron className="h-4 w-4 text-muted-foreground shrink-0" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
