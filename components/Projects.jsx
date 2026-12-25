import { siteConfig } from "../config/site";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import LinkButton from "./LinkButton";

function Projects({ projects }) {
  return (
    <section
      id="projects"
      className="min-h-screen max-w-5xl mx-auto flex justify-center items-center mb-24"
    >
      <div className="flex flex-col justify-center items-center mx-6 xs:mx-14">
        <div>
          <SectionHeading title="Projects" />

          <div className="flex flex-col gap-12 my-12">
            {projects?.map((project, idx) => (
              <ProjectCard key={project._id} project={project} index={idx} />
            ))}
          </div>

          <div className="flex justify-center items-center">
            <LinkButton
              href={siteConfig.githubUrl}
              content="Check out my Github for more"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
