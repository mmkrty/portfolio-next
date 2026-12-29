import Image from "next/image";
import { useReveal } from "../lib/useReveal";
import { siteConfig } from "../config/site";
import SectionHeading from "./SectionHeading";
import ArrowLink from "./ArrowLink";
import type { SiteInfo } from "../types";

type AboutProps = Pick<SiteInfo, "abouttext" | "mainImage">;

function About({ abouttext, mainImage }: AboutProps) {
  const revealRef = useReveal<HTMLDivElement>();
  const hasCustomImage = Boolean(mainImage);
  const paragraphs = abouttext
    ? abouttext
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
    : [];

  return (
    <section
      id="about"
      className="min-h-screen max-w-5xl mx-auto flex justify-center items-center overflow-x-hidden"
    >
      <div
        ref={revealRef}
        className="flex flex-col justify-center items-center gap-4 mx-6 xs:mx-14 md:flex-row-reverse md:gap-8"
      >
        <div className="reveal reveal-right relative w-60 h-60 shrink-0 rounded-full overflow-hidden border-4 border-primary_yellow md:w-72 md:h-96 md:rounded-md">
          <Image
            src={mainImage || "/thumb.png"}
            alt={siteConfig.name}
            fill
            sizes="(max-width: 768px) 240px, 288px"
            className={
              hasCustomImage
                ? "object-cover"
                : "object-cover scale-150 origin-[10%_45%]"
            }
          />
        </div>
        <div className="reveal reveal-left">
          <SectionHeading title="About me" />
          {paragraphs.length > 0 && (
            <div className="space-y-4 mb-4">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          )}
          <ArrowLink href={siteConfig.aboutPostHref}>
            Find out more about me
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}

export default About;
