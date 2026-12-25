import Head from "next/head";
import { PortableText } from "@portabletext/react";
import { client } from "../../lib/sanity.client";
import { postSlugsQuery, postBySlugQuery } from "../../lib/queries";
import { formatDate } from "../../lib/formatDate";
import { siteConfig } from "../../config/site";
import { RichTextComponents } from "../../components/RichTextComponents";
import LinkButton from "../../components/LinkButton";

export async function getStaticPaths() {
  const slugs = await client.fetch(postSlugsQuery);

  return {
    paths: (slugs || []).filter(Boolean).map((slug) => `/blogs/${slug}`),
    fallback: "blocking",
  };
}

export const getStaticProps = async ({ params }) => {
  const slug = params?.slug;

  if (!slug) {
    return { notFound: true };
  }

  const post = await client.fetch(postBySlugQuery, { slug });

  if (!post) {
    return { notFound: true };
  }

  return {
    props: {
      post,
    },
    revalidate: 60,
  };
};

export function BlogPost({ post }) {
  const rawDate = post.publishedAt || post._createdAt;
  const publishedDate = formatDate(rawDate);
  const categories = (post.categories || []).filter(Boolean);

  return (
    <main className="min-h-screen max-w-3xl mt-36 mb-20 mx-auto flex justify-center items-start">
      <Head>
        <title>
          {post?.title
            ? `${post.title} | ${siteConfig.name}`
            : `Blog | ${siteConfig.name}`}
        </title>
        {post?.description && (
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
          {(publishedDate || post.author?.name) && (
            <p className="text-sm font-fira text-primary_grey mb-4">
              {publishedDate && (
                <time dateTime={rawDate}>{publishedDate}</time>
              )}
              {publishedDate && post.author?.name && " · "}
              {post.author?.name && <span>By {post.author.name}</span>}
            </p>
          )}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span
                  key={category._id || category.title}
                  className="bg-primary_blue text-white px-2 py-1 rounded-md text-sm"
                >
                  {category.title}
                </span>
              ))}
            </div>
          )}
        </header>
        {post.body && (
          <PortableText value={post.body} components={RichTextComponents} />
        )}
        <LinkButton href="/blogs" content="Back to Blog" className="mt-10" />
      </article>
    </main>
  );
}

export default BlogPost;
