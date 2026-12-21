import React from "react";
import SectionHeading from "../sectionHeading/sectionHeading";

import { motion } from "framer-motion";
import { fadeInBottomVariant } from "../../framer_variants/variants";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: "/icons/html5_icon.svg", alt: "HTML5", width: "48px" },
      { name: "CSS3", icon: "/icons/css3_icon.svg", alt: "CSS3", width: "52px" },
      { name: "Javascript", icon: "/icons/javascript_icon.svg", alt: "Javascript", width: "48px" },
    ],
  },
  {
    title: "Frameworks/Libraries",
    skills: [
      { name: "React", icon: "/icons/reactjs_icon.svg", alt: "react", width: "48px" },
      { name: "NextJS", icon: "/icons/nextjs_icon.svg", alt: "nextjs", width: "48px" },
      { name: "Tailwind", icon: "/icons/tailwind_css_icon.svg", alt: "tailwind", width: "48px" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Rails", icon: "/icons/on_ruby_rails_icon.svg", alt: "rails", width: "48px" },
      { name: "PostgreSQL", icon: "/icons/postgresql_icon.svg", alt: "postgresQL", width: "48px" },
      { name: "Firebase", icon: "/icons/logo_firebase_icon.svg", alt: "firebase", width: "48px" },
    ],
  },
  {
    title: "Other tools",
    skills: [
      { name: "Git", icon: "/icons/git_icon.svg", alt: "git", width: "48px" },
      { name: "Github", icon: "/icons/github_icon.svg", alt: "github", width: "48px" },
      { name: "Figma", icon: "/icons/figma_icon.svg", alt: "figma", width: "48px" },
    ],
  },
];

function Skills() {
  return (
    <motion.section
      variants={fadeInBottomVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      id="skills"
      className="max-w-5xl my-0 mx-auto flex justify-center items-center mb-24 md:min-h-screen"
    >
      <div className="flex flex-col justify-center mx-6 xs:mx-14 w-full">
        <SectionHeading title="Skills" />
        <p>Here are some tech skills I&apos;ve delved into:</p>
        <div className="font-fira mt-3 gap-4 grid grid-cols-1 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="bg-primary_black_light py-3 px-4 rounded-sm"
            >
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <div className="flex justify-around items-end my-6 gap-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col justify-center items-center"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.alt}
                      className="filter-grey"
                      width={skill.width}
                    />
                    <h4 className="mt-1">{skill.name}</h4>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Skills;
