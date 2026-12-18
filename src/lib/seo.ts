import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  /** Use the title verbatim instead of applying the "· ZSTH Engineering" suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
  noIndex?: boolean;
};

/** Build consistent per-page metadata: canonical URL, Open Graph and Twitter cards. */
export function createMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  tags,
  noIndex = false,
}: SeoInput): Metadata {
  const resolvedTitle = absoluteTitle ? title : `${title} · ${siteConfig.brand}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.brand,
      title: resolvedTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime, tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
