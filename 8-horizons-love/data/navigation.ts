import {
  BookOpen,
  Compass,
  Home,
  Library,
  Map,
  PenLine,
  ScanHeart,
  Settings,
} from "lucide-react";

export const navigationItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/horizons", label: "The 8 Horizons", icon: Compass },
  { href: "/scan", label: "Relationship Scan", icon: ScanHeart },
  { href: "/my-map", label: "My Map", icon: Map },
  { href: "/practices", label: "Practices", icon: BookOpen },
  { href: "/journal", label: "Journal", icon: PenLine },
  { href: "/resources", label: "Resources", icon: Library },
  { href: "/settings", label: "Settings", icon: Settings },
];
