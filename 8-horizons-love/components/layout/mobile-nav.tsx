"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-teal/10 bg-parchment/85 px-4 py-3 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-teal text-parchment">
            <Heart className="size-5" />
          </span>
          <span className="font-serif text-xl text-teal">8 Horizons</span>
        </Link>
      </div>
      <nav className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {navigationItems.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full border border-teal/10 bg-white/40 px-3 py-2 text-xs font-semibold text-teal/70",
                isActive && "border-gold/40 bg-white text-teal",
              )}
            >
              <Icon className="size-3.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
