import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import { getAllPosts } from "../../lib/content";
import { siteConfig } from "../../config/site";
import BlogsList from "../../components/BlogsList";
import BlogHeader from "../../components/BlogHeader";
import type { PostMeta } from "../../types";

interface BlogsProps {
  posts: PostMeta[];
}

export const getStaticProps: GetStaticProps<BlogsProps> = async () => {
  const posts = getAllPosts();

  return {
    props: {
      posts,
    },
  };
};

export default function Blogs({
  posts,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <main className="min-h-screen">
      <Head>
        <title>{`Blog | ${siteConfig.name}`}</title>
      </Head>
      <BlogHeader />
      <BlogsList posts={posts} />
    </main>
  );
}
