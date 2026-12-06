import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedPages = [{ portuguese: "/", english: "/en" }];

  return localizedPages.flatMap(({ portuguese, english }) => {
    const languages = {
      "pt-BR": `${siteUrl}${portuguese}`,
      en: `${siteUrl}${english}`,
    };

    return [
      {
        url: languages["pt-BR"],
        alternates: { languages },
      },
      {
        url: languages.en,
        alternates: { languages },
      },
    ];
  });
}
