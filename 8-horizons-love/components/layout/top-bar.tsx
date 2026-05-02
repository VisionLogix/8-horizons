"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Heart, Search } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-teal/10 bg-parchment/82 px-4 py-3 backdrop-blur-2xl sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 lg:hidden">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-teal text-parchment">
            <Heart className="size-5" />
          </span>
          <span className="font-serif text-xl text-teal">8 Horizons</span>
        </Link>

        <div className="hidden lg:block">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Good afternoon</p>
          <p className="mt-1 font-serif text-2xl leading-none text-teal">Return to the field with care.</p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button className="hidden h-11 items-center gap-2 rounded-full border border-teal/10 bg-white/45 px-4 text-sm font-medium text-teal/60 shadow-sm transition hover:bg-white/70 hover:text-teal sm:flex">
            <Search className="size-4" />
            Search
          </button>
          <button className="relative flex size-11 items-center justify-center rounded-full border border-teal/10 bg-white/55 text-teal shadow-sm transition hover:bg-white/80">
            <Bell className="size-5" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-coral" />
          </button>
          <div className="flex items-center gap-3 rounded-full border border-teal/10 bg-white/55 py-1.5 pl-2 pr-3 shadow-sm">
            <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-gold to-coral text-xs font-bold text-white">
              IL
            </span>
            <span className="hidden text-sm font-semibold text-teal sm:block">Member</span>
          </div>
        </div>
      </div>

      <nav className="mx-auto mt-3 flex max-w-[1440px] gap-2 overflow-x-auto pb-1 lg:hidden">
        {navigationItems.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full border border-teal/10 bg-white/42 px-3 py-2 text-xs font-semibold text-teal/68 transition",
                isActive && "border-gold/30 bg-white text-teal shadow-sm",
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
