import Image from "next/image";
import { motion } from "framer-motion";
import {
  fadeInRightVariant,
  fadeInLeftVariant,
  scrollRevealProps,
} from "../lib/motion";
import { siteConfig } from "../config/site";
import { urlFor } from "../lib/sanity";
import SectionHeading from "./SectionHeading";
import ArrowLink from "./ArrowLink";

function About({ abouttext, mainImage }) {
  const sanityImageUrl = urlFor(mainImage)
    ?.width(900)
    .height(1200)
    .fit("crop")
    .auto("format")
    .url();

  return (
    <section
      id="about"
      className="min-h-screen max-w-5xl mx-auto flex justify-center items-center overflow-x-hidden"
    >
      <motion.div
        {...scrollRevealProps}
        className="flex flex-col justify-center items-center gap-4 mx-6 xs:mx-14 md:flex-row-reverse md:gap-8"
      >
        <motion.div
          variants={fadeInRightVariant}
          className="relative w-60 h-60 shrink-0 rounded-full overflow-hidden border-4 border-primary_yellow md:w-72 md:h-96 md:rounded-md"
        >
          <Image
            src={sanityImageUrl || "/thumb.png"}
            alt={siteConfig.name}
            fill
            sizes="(max-width: 768px) 240px, 288px"
            className={
              sanityImageUrl
                ? "object-cover"
                : "object-cover scale-150 origin-[10%_45%]"
            }
          />
        </motion.div>
        <motion.div variants={fadeInLeftVariant}>
          <SectionHeading title="About me" />
          {abouttext && <p className="text-lg mb-2">{abouttext}</p>}
          <ArrowLink href={siteConfig.aboutPostHref}>
            Find out more about me
          </ArrowLink>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default About;
