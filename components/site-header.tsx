"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id);
        }
      },
      { rootMargin: "-13% 0px -48% 0px" },
    );
    for (const id of ["top", "ecosystem", "services", "approach", "founder", "enquiry"]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menu) return;
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !nav.current?.contains(event.target) &&
        !menuButton.current?.contains(event.target)
      ) {
        setMenu(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

  const closeMenu = () => setMenu(false);
  const isHome = pathname === "/";

  return (
    <header className="masthead">
      <div className="wrap mast-inner">
        <Link className="brand" href="/" onClick={closeMenu} aria-label="Shisanya Global Solutions, home">
          <img
            width={557}
            height={112}
            src="/assets/SGS-logo-reverse.svg"
            alt="SGS | Shisanya Global Solutions Limited"
          />
        </Link>

        <nav ref={nav} id="primary" aria-label="Main" className={menu ? "primary open" : "primary"}>
          <Link
            href="/"
            onClick={closeMenu}
            aria-current={isHome && (section === "" || section === "top" || section === "ecosystem" || section === "approach") ? "page" : undefined}
          >
            Overview
          </Link>
          <Link
            href="/#services"
            onClick={closeMenu}
            aria-current={isHome && section === "services" ? "location" : undefined}
          >
            Advisory
          </Link>
          <Link
            href="/venture-studio"
            onClick={closeMenu}
            aria-current={pathname === "/venture-studio" ? "page" : undefined}
          >
            Venture Studio
          </Link>
          <Link
            href="/exchange"
            onClick={closeMenu}
            aria-current={pathname === "/exchange" ? "page" : undefined}
          >
            Exchange
          </Link>
          <Link
            href="/#founder"
            onClick={closeMenu}
            aria-current={isHome && section === "founder" ? "location" : undefined}
          >
            Meet Euralia
          </Link>
          <Link
            href="/#enquiry"
            onClick={closeMenu}
            aria-current={isHome && section === "enquiry" ? "location" : undefined}
            className="nav-contact"
          >
            Start a conversation
          </Link>
        </nav>

        <button
          type="button"
          ref={menuButton}
          className="burger"
          aria-expanded={menu}
          aria-controls="primary"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          onClick={() => setMenu((prev) => !prev)}
        >
          {menu ? (
            <span aria-hidden="true">×</span>
          ) : (
            <>
              <i />
              <i />
              <i />
            </>
          )}
        </button>
      </div>
    </header>
  );
}
