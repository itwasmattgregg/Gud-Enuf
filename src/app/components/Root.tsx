import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  const ink = tone === "dark" ? "text-[#f3efe6]" : "text-foreground";
  const accent = tone === "dark" ? "text-[#b7c7b4]" : "text-primary";

  return (
    <span className="inline-flex items-baseline gap-[0.28em] leading-none">
      <span
        className={`font-brand text-[1.7rem] font-bold tracking-[-0.05em] md:text-[1.95rem] ${ink}`}
      >
        Gud
      </span>
      <span
        className={`font-display text-[1.95rem] italic font-medium tracking-[-0.03em] md:text-[2.2rem] ${accent}`}
      >
        Enuf
      </span>
    </span>
  );
}

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export function Root() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8" aria-label="Primary">
          <Link
            to="/"
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            aria-label="Gud Enuf home"
          >
            <Wordmark />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-[0.95rem] tracking-wide transition-colors ${
                  isActive(item.to)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {menuOpen && (
          <div id="mobile-nav" className="border-t border-border md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`py-3 text-lg ${
                    isActive(item.to) ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-auto border-t border-border bg-[#1c1916] text-[#f3efe6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <div className="mb-3">
              <Wordmark tone="dark" />
            </div>
            <p className="text-sm text-[#c9c1b4]">
              © 2026 Gud Enuf. Good enough, by design.
            </p>
          </div>
          <a
            href="mailto:hello@gudenuf.com"
            className="text-sm text-[#c9c1b4] transition-colors hover:text-[#f3efe6]"
          >
            hello@gudenuf.com
          </a>
        </div>
      </footer>
    </div>
  );
}
