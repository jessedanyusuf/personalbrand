import type { Metadata } from "next";

/** Search and social sharing details shared by every page in the editorial site. */
export const SITE_URL = "https://jessedanyusuf.com";
export const SITE_NAME = "Jesse Dan-Yusuf";
export const TAGLINE = "I help people find their story in God's story.";
export const HOME_TITLE = "Jesse Dan-Yusuf | Pastor, Creator, Entrepreneur & Author";
export const HOME_DESCRIPTION =
  "Jesse Dan-Yusuf helps people find their story in God's story. Lead Pastor of One City Church in Abuja, leading the creative studio Fyreworks, and writing Masterpiece: ideas for becoming who God made you to be.";

/** 1200×630 share card used by Facebook, LinkedIn, WhatsApp, X, iMessage and Slack previews. */
export const OG_IMAGE = {
  url: "/images/og-jesse-dan-yusuf-v2.jpg",
  width: 1200,
  height: 630,
  alt: "Jesse Dan-Yusuf: I help people find their story in God's story.",
  type: "image/jpeg",
};

export const TWITTER_HANDLE = "@jessedanyusuf";

/** The Masterpiece book, for search engines' structured data. */
export const BOOK = {
  name: "Masterpiece: The Art of Finding Your Story in God's Story",
  description:
    "Masterpiece is about how God, through his grace, shapes us into the people he created us to be, helping us discover who we are, why we're here, and how our lives find their deepest meaning in his greater story.",
  datePublished: "2027-01-31",
  image: "/images/masterpiece-book.webp",
};

/** Share card for the Masterpiece page. */
export const MASTERPIECE_OG_IMAGE = {
  url: "/images/og-masterpiece.jpg",
  width: 1200,
  height: 630,
  alt: "Masterpiece: The Art of Finding Your Story in God's Story, a book by Jesse Dan-Yusuf. Coming 31 January 2027.",
  type: "image/jpeg",
};

export const SAME_AS = [
  "https://www.instagram.com/jessedanyusuf",
  "https://www.tiktok.com/@jessedanyusuf",
  "https://www.youtube.com/@jessedanyusuf",
  "https://twitter.com/jessedanyusuf",
  "https://www.linkedin.com/in/jessedanyusuf",
  "https://www.facebook.com/jessedanyusuf",
];

/**
 * Full metadata for one page. Next replaces (rather than merges) a parent's openGraph and twitter objects,
 * so every page restates the share image and handles here instead of relying on the root layout.
 */
export function pageMeta({
  title,
  description,
  path,
  image = OG_IMAGE,
}: {
  title?: string;
  description: string;
  path: string;
  /** A page-specific 1200×630 share card; defaults to the site's. */
  image?: typeof OG_IMAGE;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : HOME_TITLE;
  return {
    ...(title ? { title } : { title: { absolute: HOME_TITLE } }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
