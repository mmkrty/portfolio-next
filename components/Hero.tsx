import { siteConfig } from "../config/site";
import LinkButton from "./LinkButton";
import type { SiteInfo } from "../types";

type HeroProps = Partial<
  Pick<SiteInfo, "firstname" | "lastname" | "headerline">
>;

function Hero({ firstname, lastname, headerline }: HeroProps) {
  const fullName = [firstname, lastname].filter(Boolean).join(", ");

  return (
    <section
      id="top"
      className="animate-fade-in-up min-h-screen max-w-5xl mx-auto flex justify-center items-center"
    >
      <div className="mx-6 xs:mx-14">
        <p className="font-fira mb-5">Hi, this is</p>
        <h1 className="text-6xl font-black mb-2 text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-white">
          {fullName || siteConfig.name}
        </h1>
        {headerline && (
          <h2 className="text-5xl font-medium mb-6">{headerline}</h2>
        )}
        <LinkButton href={siteConfig.cvUrl}>Download My CV</LinkButton>
      </div>
    </section>
  );
}

export default Hero;
