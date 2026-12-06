"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  localeFromPath,
  messages,
  pathForPage,
  switchLocalePath,
} from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const copy = messages[locale].common;
  const targetLocale = locale === "en" ? "pt" : "en";

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "pt-BR";
  }, [locale]);

  return (
    <header className="site-header">
      <div className="site-header__inner mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Link
          className="brand"
          href={pathForPage(locale, "home")}
          aria-label="João Batista Júnior"
        >
          João Batista Júnior<span className="brand-mark">.</span>
        </Link>

        <Link
          className="language-toggle"
          href={switchLocalePath(pathname, targetLocale)}
          hrefLang={targetLocale === "en" ? "en" : "pt-BR"}
          aria-label={copy.switchTo}
        >
          {copy.languageButton}
        </Link>
      </div>
    </header>
  );
}
