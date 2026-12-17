"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  localeFromPath,
  messages,
  pathForPage,
  switchLocalePath,
} from "@/lib/language";

export function SiteHeader() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const copy = messages[locale].common;
  const targetLocale = locale === "en" ? "pt" : "en";
  const [openMenuPathname, setOpenMenuPathname] = useState<string | null>(null);
  const isMenuOpen = openMenuPathname === pathname;

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "pt-BR";
  }, [locale]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuPathname(null);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Link
          className="brand"
          href={pathForPage(locale, "home")}
          aria-label="João Batista Júnior"
        >
          <span className="brand-mark">{"{"}</span>
          João Batista Júnior
          <span className="brand-mark">{"/}"}</span>
        </Link>

        <nav
          className="site-nav"
          id="site-navigation"
          aria-label={copy.sectionNavigation}
          data-open={isMenuOpen}
        >
          <a
            href={`${pathForPage(locale, "home")}#home`}
            onClick={() => setOpenMenuPathname(null)}
          >
            {copy.home}
          </a>
          <a
            href={`${pathForPage(locale, "home")}#projects`}
            onClick={() => setOpenMenuPathname(null)}
          >
            {copy.projects}
          </a>
          <a
            href={`${pathForPage(locale, "home")}#education`}
            onClick={() => setOpenMenuPathname(null)}
          >
            {copy.education}
          </a>
          <a
            href={`${pathForPage(locale, "home")}#contact`}
            onClick={() => setOpenMenuPathname(null)}
          >
            {copy.contact}
          </a>
        </nav>

        <div className="site-header__actions">
          <Link
            className="language-toggle"
            href={switchLocalePath(pathname, targetLocale)}
            hrefLang={targetLocale === "en" ? "en" : "pt-BR"}
            aria-label={copy.switchTo}
          >
            {copy.languageButton}
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-controls="site-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
            onClick={() => setOpenMenuPathname(isMenuOpen ? null : pathname)}
          >
            <span className="menu-toggle__icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
