import React from "react";
import { PortableText } from "@portabletext/react";
import { RichTextComponents } from "../../components/RichTextComponents";
import urlFor from "../../lib/urlFor";

import { motion } from "framer-motion";
import { fadeInBottomVariant } from "../../framer_variants/variants";

function ProjectCard({ project, index }) {
  return (
    <motion.article
      variants={fadeInBottomVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="gap-4 grid grid-cols-1 md:grid-cols-2"
    >
      <div className="relative rounded-sm overflow-hidden md:self-stretch">
        <img
          className="object-contain h-full w-full md:object-cover border-2 border-primary_yellow"
          src={urlFor(project.image).url()}
          alt={project.name}
        />
      </div>

      <div className={`${index % 2 !== 0 ? "md:order-first" : ""}`}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-2xl font-semibold">{project.name}</h3>
          <div className="flex gap-2">
            {project.link && (
              <a
                href={project.link}
                className="inline-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/icons/external_link_icon.svg"
                  alt="link"
                  className="filter-grey"
                  width="32px"
                />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                className="inline-block"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/icons/github_icon.svg"
                  alt="github"
                  className="filter-grey"
                  width="32px"
                />
              </a>
            )}
          </div>
        </div>

        <PortableText
          value={project.description}
          components={RichTextComponents}
        />
        <hr className="h-px border-0 mt-3 bg-gray-400 "></hr>
        <div className="font-fira flex gap-2 mt-3 flex-wrap">
          {project.technologies?.map((tech, idx) => (
            <p key={idx}>{tech.title}</p>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
