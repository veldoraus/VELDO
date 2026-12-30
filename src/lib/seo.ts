import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://veldo-seven.vercel.app";

export function buildProductAlternates(params: {
  locale: "en" | "fr";
  slugEn: string;
  slugFr: string;
}): Metadata["alternates"] {
  const enUrl = `${SITE_URL}/en/products/${params.slugEn}`;
  const frUrl = `${SITE_URL}/fr/products/${params.slugFr}`;

  return {
    canonical: params.locale === "en" ? enUrl : frUrl,
    languages: {
      "en-CA": enUrl,
      "fr-CA": frUrl,
      "x-default": enUrl,
    },
  };
}
