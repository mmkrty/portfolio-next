import Head from "next/head";
import { getAllPosts } from "../../lib/content";
import { siteConfig } from "../../config/site";
import BlogsList from "../../components/BlogsList";
import BlogHeader from "../../components/BlogHeader";

export const getStaticProps = async () => {
  const posts = getAllPosts();

  return {
    props: {
      posts,
    },
  };
};

export default function Blogs({ posts }) {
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
