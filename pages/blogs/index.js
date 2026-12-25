import Head from "next/head";
import { client } from "../../lib/sanity.client";
import { postsListQuery } from "../../lib/queries";
import { siteConfig } from "../../config/site";
import BlogsList from "../../components/BlogsList";
import BlogHeader from "../../components/BlogHeader";

export const getStaticProps = async () => {
  const posts = await client.fetch(postsListQuery);

  return {
    props: {
      posts: posts || [],
    },
    revalidate: 60,
  };
};

function Blogs({ posts }) {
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

export default Blogs;
