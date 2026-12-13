"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/projects", "Work"],
  ["/experience", "Experience"],
  ["/expertise", "Expertise"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" href="/">
          <span className="brand-mark">K.</span>
          <span>Karthick B<span className="brand-dot">.</span></span>
        </Link>
        <div className="nav-links">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={pathname.startsWith(href) ? "nav-link active" : "nav-link"}>
              {label}
            </Link>
          ))}
        </div>
        <Link className="nav-cta" href="/contact">Let&apos;s talk <span>↗</span></Link>
      </nav>
    </header>
  );
}
