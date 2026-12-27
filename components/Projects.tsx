import { siteConfig } from "../config/site";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import LinkButton from "./LinkButton";
import type { Project } from "../types";

interface ProjectsProps {
  projects?: Project[];
}

function Projects({ projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="min-h-screen max-w-5xl mx-auto flex justify-center items-center mb-24"
    >
      <div className="w-full mx-6 xs:mx-14">
        <SectionHeading title="Projects" />

        <div className="flex flex-col gap-12 my-12">
          {projects?.map((project, idx) => (
            <ProjectCard key={project.name} project={project} index={idx} />
          ))}
        </div>

        <div className="flex justify-center items-center">
          <LinkButton href={siteConfig.githubUrl}>
            Check out my Github for more
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

export default Projects;
