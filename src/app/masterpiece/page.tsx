import { MASTERPIECE_OG_IMAGE, pageMeta } from "@/lib/seo";
import { MasterpiecePage } from "./MasterpiecePage";

export const metadata = pageMeta({
  title: "Masterpiece: The Art of Finding Your Story in God's Story",
  description:
    "Masterpiece, a book by Jesse Dan-Yusuf, coming 31 January 2027. Discover who you are, why you're here, and what it means to find your story in God's story. Preorder the book, become a patron, and join the newsletter.",
  path: "/masterpiece",
  image: MASTERPIECE_OG_IMAGE,
});

export default function Page() {
  return <MasterpiecePage />;
}
