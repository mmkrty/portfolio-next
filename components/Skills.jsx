import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInBottomVariant } from "../framer_variants/variants";
import { siteConfig } from "../config/site";
import SectionHeading from "./SectionHeading";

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
          {siteConfig.skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-primary_black_light py-3 px-4 rounded-sm"
            >
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <ul className="flex justify-around items-end my-6 gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-col justify-center items-center"
                  >
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      className="filter-grey"
                      width={skill.width}
                      height={skill.height}
                    />
                    <span className="mt-1">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Skills;
