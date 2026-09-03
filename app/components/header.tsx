"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileCheck2, LayoutDashboard, ListChecks, Send } from "lucide-react";

const links = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/workflows", label: "Workflows", icon: ListChecks },
  { href: "/morning-note", label: "Morning Note", icon: FileCheck2 },
  { href: "/distribution", label: "Distribution", icon: Send },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="x1news overview">
        <span className="brand-mark">X1</span>
        <span>x1news</span>
      </Link>
      <nav aria-label="Primary navigation">
        {links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={pathname === href ? "active" : ""}>
            <Icon size={17} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <span className="demo-badge">Portfolio demo</span>
    </header>
  );
}
