"use client";

import { usePathname } from "next/navigation";
import { CurrentYear } from "@/components/current-year";
import { localeFromPath, messages } from "@/lib/language";

export function SiteFooter() {
  const locale = localeFromPath(usePathname());
  const copy = messages[locale].common;

  return (
    <footer className="site-footer">
      <div className="site-footer__inner mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p>
          João Batista Júnior · {copy.footerRole} © <CurrentYear />
        </p>
      </div>
    </footer>
  );
}
