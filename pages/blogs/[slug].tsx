import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Head from "next/head";
import ReactMarkdown from "react-markdown";
import { getPostBySlug, getPostSlugs } from "../../lib/content";
import { formatDate } from "../../lib/formatDate";
import { siteConfig } from "../../config/site";
import { MarkdownComponents } from "../../components/MarkdownComponents";
import CategoryTags from "../../components/CategoryTags";
import LinkButton from "../../components/LinkButton";
import type { Post } from "../../types";

interface BlogPostParams {
  slug: string;
  [key: string]: string;
}

interface BlogPostProps {
  post: Post;
}

export const getStaticPaths: GetStaticPaths<BlogPostParams> = async () => {
  const slugs = getPostSlugs();

  return {
    paths: slugs.map((slug) => `/blogs/${slug}`),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<
  BlogPostProps,
  BlogPostParams
> = async ({ params }) => {
  const slug = params?.slug;

  if (!slug) {
    return { notFound: true };
  }

  const post = getPostBySlug(slug);

  if (!post) {
    return { notFound: true };
  }

  return {
    props: {
      post,
    },
  };
};

export default function BlogPost({
  post,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const publishedDate = formatDate(post.date);

  return (
    <main className="min-h-screen max-w-3xl mt-36 mb-20 mx-auto flex justify-center items-start">
      <Head>
        <title>
          {post.title
            ? `${post.title} | ${siteConfig.name}`
            : `Blog | ${siteConfig.name}`}
        </title>
        {post.description && (
          <meta
            name="description"
            key="description"
            content={post.description}
          />
        )}
      </Head>
      <article className="w-full mx-4">
        <header className="mb-8">
          <h1 className="text-5xl font-bold mb-4">{post.title}</h1>
          {(publishedDate || post.author) && (
            <p className="text-sm font-fira text-primary_grey mb-4">
              {publishedDate && (
                <time dateTime={post.date}>{publishedDate}</time>
              )}
              {publishedDate && post.author && " · "}
              {post.author && <span>By {post.author}</span>}
            </p>
          )}
          <CategoryTags categories={post.categories} />
        </header>
        {post.body && (
          <ReactMarkdown components={MarkdownComponents}>
            {post.body}
          </ReactMarkdown>
        )}
        <LinkButton href="/blogs" className="mt-10">
          Back to Blog
        </LinkButton>
      </article>
    </main>
  );
}
