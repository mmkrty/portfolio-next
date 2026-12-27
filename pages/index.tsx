import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { getFeaturedProjects, getSiteInfo } from "../lib/content";
import type { Project, SiteInfo } from "../types";

interface HomeProps {
  projects: Project[];
  ownerInfo: SiteInfo;
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const projects = getFeaturedProjects();
  const ownerInfo = getSiteInfo();

  return {
    props: {
      projects,
      ownerInfo,
    },
  };
};

export default function Home({
  projects,
  ownerInfo,
}: InferGetStaticPropsType<typeof getStaticProps>) {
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
      <Hero firstname={firstname} lastname={lastname} headerline={headerline} />
      <About abouttext={abouttext} mainImage={mainImage} />
      <Skills />
      <Projects projects={projects} />
      <Contact contacttext={contacttext} email={email} />
    </main>
  );
}
