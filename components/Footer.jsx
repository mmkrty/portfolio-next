import { siteConfig } from "../config/site";
import SocialLinks from "./SocialLinks";

function Footer() {
  return (
    <footer className="bg-primary_black opacity-90 p-4 text-primary_grey font-fira">
      <div className="container mx-auto">
        <div className="flex justify-center items-center flex-col gap-6">
          <SocialLinks className="flex gap-4 lg:hidden" />
          <p>
            Built by {siteConfig.author}{" "}
            <span suppressHydrationWarning>{new Date().getUTCFullYear()}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
