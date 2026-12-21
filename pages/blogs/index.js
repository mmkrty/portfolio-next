import React from "react";
import Head from "next/head";
import { groq } from "next-sanity";
import { client } from "../../lib/sanity.client";
import BlogsList from "../../components/blogList/BlogsList";
import BlogHeader from "../../components/blogHeader/blogHeader";

const postQuery = groq`
  *[_type=='post'] {
    ...,
    author->,
    categories[]->
  } | order(_createdAt desc)
`;

export const getStaticProps = async ({ preview = false }) => {
  const posts = await client.fetch(postQuery);

  return { props: { posts }, revalidate: 60 };
};

function Blogs({ posts }) {
  return (
    <div className="min-h-screen">
      <Head>
        <title>Blog | Hao Chen</title>
      </Head>
      <BlogHeader />
      <BlogsList posts={posts} />
    </div>
  );
}

export default Blogs;
