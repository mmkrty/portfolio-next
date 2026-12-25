import { groq } from "next-sanity";

export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(order asc) {
    _id,
    name,
    description,
    link,
    github,
    image,
    technologies[]->{
      _id,
      title
    }
  }
`;

export const ownerInfoQuery = groq`
  *[_type == "ownerInfo"][0] {
    firstname,
    lastname,
    headerline,
    abouttext,
    contacttext,
    email,
    mainImage
  }
`;

export const postsListQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
    _id,
    title,
    slug,
    description,
    publishedAt,
    _createdAt,
    _updatedAt,
    categories[]->{
      _id,
      title
    }
  }
`;

export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)][].slug.current
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    description,
    body,
    mainImage,
    publishedAt,
    _createdAt,
    author->{
      name,
      image
    },
    categories[]->{
      _id,
      title
    }
  }
`;
