import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { useReveal } from "../lib/useReveal";
import { MarkdownComponents } from "./MarkdownComponents";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const revealRef = useReveal<HTMLElement>();
  const imageUrl = project.image || null;
  const technologies = (project.technologies || []).filter(Boolean);
  const projectName = project.name || "project";

  return (
    <article
      ref={revealRef}
      className={`reveal reveal-up gap-4 grid grid-cols-1 ${imageUrl ? "md:grid-cols-2" : ""}`.trim()}
    >
      {imageUrl && (
        <div className="relative aspect-video md:aspect-auto md:min-h-[14rem] rounded-xs overflow-hidden md:self-stretch border-2 border-primary_yellow">
          <Image
            className="object-cover"
            src={imageUrl}
            alt={project.name || "Project preview"}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      )}

      <div className={imageUrl && index % 2 !== 0 ? "md:order-first" : ""}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-2xl font-semibold">{project.name}</h3>
          <div className="flex gap-2">
            {project.link && (
              <a
                href={project.link}
                className="inline-block"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${projectName} live demo`}
              >
                <Image
                  src="/icons/external_link_icon.svg"
                  alt=""
                  className="filter-grey"
                  width={32}
                  height={32}
                />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                className="inline-block"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${projectName} source code on GitHub`}
              >
                <Image
                  src="/icons/github_icon.svg"
                  alt=""
                  className="filter-grey"
                  width={32}
                  height={32}
                />
              </a>
            )}
          </div>
        </div>

        {project.description && (
          <ReactMarkdown components={MarkdownComponents}>
            {project.description}
          </ReactMarkdown>
        )}
        <hr className="h-px border-0 mt-3 bg-gray-400" />
        <ul className="font-fira flex gap-2 mt-3 flex-wrap">
          {technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ProjectCard;
