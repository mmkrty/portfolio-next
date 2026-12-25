import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { motion } from "framer-motion";
import { fadeInBottomVariant } from "../framer_variants/variants";
import { RichTextComponents } from "./RichTextComponents";
import urlFor from "../lib/urlFor";

function ProjectCard({ project, index }) {
  const imageUrl = urlFor(project?.image)?.width(900).auto("format").url();
  const technologies = (project?.technologies || []).filter(Boolean);
  const projectName = project?.name || "project";

  return (
    <motion.article
      variants={fadeInBottomVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={`gap-4 grid grid-cols-1 ${imageUrl ? "md:grid-cols-2" : ""}`.trim()}
    >
      {imageUrl && (
        <div className="relative aspect-video md:aspect-auto md:min-h-[14rem] rounded-sm overflow-hidden md:self-stretch border-2 border-primary_yellow">
          <Image
            className="object-cover"
            src={imageUrl}
            alt={project?.name || "Project preview"}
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
          <PortableText
            value={project.description}
            components={RichTextComponents}
          />
        )}
        <hr className="h-px border-0 mt-3 bg-gray-400" />
        <ul className="font-fira flex gap-2 mt-3 flex-wrap">
          {technologies.map((tech) => (
            <li key={tech._id || tech.title}>{tech.title}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
