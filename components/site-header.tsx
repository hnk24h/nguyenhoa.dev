"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/site-data";

type SiteHeaderProps = {
  navItems: NavItem[];
  homeLink: string;
};

export function SiteHeader({ navItems, homeLink }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navState, setNavState] = useState<"" | "scrolled" | "scrolled awake" | "scrolled sleep">("");

  useEffect(() => {
    const onScroll = () => {
      const st = window.scrollY;
      if (st < 150) {
        setNavState("");
      } else if (st < 350) {
        setNavState("scrolled sleep");
      } else {
        setNavState("scrolled awake");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToHash = (href: string) => {
    setMenuOpen(false);
    const hash = href.includes("#") ? href.split("#")[1] : "";
    if (!hash) return;
    const section = document.getElementById(hash);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light site-navbar-target ${navState}`}
      id="ftco-navbar"
    >
      <div className="container">
        <Link className="navbar-brand" href={homeLink}>
          Clyde<span>.</span>
        </Link>
        <button
          className={`navbar-toggler js-fh5co-nav-toggle fh5co-nav-toggle ${menuOpen ? "active" : ""}`}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="oi oi-menu" /> Menu
        </button>
        <div
          className={`navbar-collapse collapse${menuOpen ? " show" : ""}`}
          id="ftco-nav"
        >
          <ul className="navbar-nav nav ml-auto">
            {navItems.map((item) => {
              const isHashOnly = item.href.startsWith("#");
              const isHomeActive = pathname === "/" && item.href === "#home-section";
              return (
                <li key={item.label} className={`nav-item${isHomeActive ? " active" : ""}`}>
                  {isHashOnly ? (
                    <a
                      href={item.href}
                      className="nav-link"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHash(item.href);
                      }}
                    >
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link
                      className="nav-link"
                      href={item.href}
                      onClick={(e) => {
                        setMenuOpen(false);
                        if (pathname === "/" && item.href.includes("#")) {
                          e.preventDefault();
                          scrollToHash(item.href);
                        }
                      }}
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
