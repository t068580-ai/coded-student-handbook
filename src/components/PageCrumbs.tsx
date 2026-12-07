import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BACK } from "@/lib/transitions";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

/** Breadcrumb trail (shadcn), RTL-aware separators. Last item is the current page. */
export function PageCrumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {items.map((it, i) => (
          <span key={i} className="contents">
            <BreadcrumbItem>
              {it.href && i < items.length - 1 ? (
                <BreadcrumbLink asChild>
                  <Link href={it.href} transitionTypes={BACK}>
                    {it.label}
                  </Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="block max-w-[min(48ch,70vw)] truncate">{it.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {i < items.length - 1 && (
              <BreadcrumbSeparator>
                <ChevronRight className="rtl:rotate-180" />
              </BreadcrumbSeparator>
            )}
          </span>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
