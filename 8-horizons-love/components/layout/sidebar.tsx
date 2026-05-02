"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Sparkles } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-80 border-r border-teal/10 bg-[#f7efdf]/82 px-5 py-6 shadow-[18px_0_60px_rgba(79,54,31,0.07)] backdrop-blur-2xl lg:block">
      <Link
        href="/"
        className="flex items-center gap-3 rounded-[1.7rem] border border-white/70 bg-white/42 p-3 shadow-sm"
      >
        <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal to-teal/80 text-parchment shadow-glow">
          <Heart className="size-6" />
        </span>
        <span>
          <span className="block font-serif text-2xl leading-tight text-teal">8 Horizons</span>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-gold">of Love</span>
        </span>
      </Link>

      <nav className="mt-8 space-y-1.5">
        {navigationItems.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm font-semibold text-teal/68 transition duration-200",
                "hover:bg-white/52 hover:text-teal",
                isActive && "bg-white/85 text-teal shadow-sm ring-1 ring-gold/18",
              )}
            >
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-xl bg-teal/7 text-teal/62 transition",
                  "group-hover:bg-teal/10 group-hover:text-teal",
                  isActive && "bg-gold/14 text-gold",
                )}
              >
                <Icon className="size-4" />
              </span>
              <span>{item.label}</span>
              {isActive && <span className="absolute right-3 size-1.5 rounded-full bg-gold" />}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-5 right-5 overflow-hidden rounded-[1.8rem] border border-gold/25 bg-gradient-to-br from-white/70 via-white/45 to-gold/12 p-5 text-sm text-teal/75 shadow-card">
        <div className="absolute -right-8 -top-8 size-24 rounded-full bg-coral/16 blur-2xl" />
        <div className="relative">
          <div className="mb-3 flex size-10 items-center justify-center rounded-2xl bg-teal/10 text-teal">
            <Sparkles className="size-5" />
          </div>
          <p className="font-serif text-xl leading-tight text-teal">Today&apos;s orientation</p>
          <p className="mt-2 leading-6">Move slowly enough that truth can arrive without force.</p>
        </div>
      </div>
    </aside>
  );
}
