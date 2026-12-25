import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { client } from "../lib/sanity.client";
import { featuredProjectsQuery, ownerInfoQuery } from "../lib/queries";

export const getStaticProps = async () => {
  const [projects, ownerInfo] = await Promise.all([
    client.fetch(featuredProjectsQuery),
    client.fetch(ownerInfoQuery),
  ]);

  return {
    props: {
      projects: projects || [],
      ownerInfo: ownerInfo || null,
    },
    revalidate: 60,
  };
};

export default function Home({ projects, ownerInfo }) {
  const {
    firstname,
    lastname,
    headerline,
    abouttext,
    contacttext,
    email,
    mainImage,
  } = ownerInfo || {};

  return (
    <main>
      <Hero
        firstname={firstname}
        lastname={lastname}
        headerline={headerline}
      />
      <About abouttext={abouttext} mainImage={mainImage} />
      <Skills />
      <Projects projects={projects} />
      <Contact contacttext={contacttext} email={email} />
    </main>
  );
}
