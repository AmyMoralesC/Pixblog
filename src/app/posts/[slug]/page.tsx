import type { Metadata } from "next";
import { PostDetail } from "@/features/blog/components/PostDetail";
import { posts } from "@/features/blog/data/posts";
import { getArticle } from "@/features/blog/services/articles";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

// Every article lives in the repository, so any other slug is a 404 without rendering anything.
export const dynamicParams = false;

export const generateStaticParams = () => posts.filter((post) => post.readable).map(({ slug }) => ({ slug }));

const getPost = async ({ params }: PostPageProps) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug)!;
};

export async function generateMetadata(props: PostPageProps): Promise<Metadata> {
  const { title, summary, image, author, date } = await getPost(props);
  return {
    title: title.es,
    description: summary.es,
    authors: [{ name: author }],
    openGraph: { type: "article", title: title.es, description: summary.es, images: [image], publishedTime: date },
  };
}

export default async function PostPage(props: PostPageProps) {
  const post = await getPost(props);
  return <PostDetail post={post} article={await getArticle(post.slug)} />;
}
