"use client";

import { usePathname } from "next/navigation";
import { localeFromPath, messages } from "@/lib/language";

export function SkipLink() {
  const locale = localeFromPath(usePathname());
  return (
    <a className="skip-link" href={`#conteudo-${locale}`}>
      {messages[locale].common.skipLink}
    </a>
  );
}
