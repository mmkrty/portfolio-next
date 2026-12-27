import Image from "next/image";
import { siteConfig } from "../config/site";

interface SocialLinksProps {
  className?: string;
}

function SocialLinks({ className = "flex gap-4" }: SocialLinksProps) {
  return (
    <div className={className}>
      {siteConfig.socialLinks.map((item) => (
        <a
          key={item.name}
          href={item.href}
          rel="noopener noreferrer"
          target="_blank"
          aria-label={item.name}
        >
          <Image
            src={item.icon}
            alt=""
            className="filter-grey"
            width={32}
            height={32}
          />
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
