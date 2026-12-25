import Link from "next/link";

const BASE_CLASSES =
  "inline-block text-primary_yellow font-fira py-4 px-6 border rounded-sm border-primary_yellow hover:bg-primary_yellow hover:bg-opacity-20 transition-all ease-in-out duration-300";

function LinkButton({ href = "#", content, className = "" }) {
  const combinedClasses = `${BASE_CLASSES} ${className}`.trim();
  const isInternal = href.startsWith("/") || href.startsWith("#");
  const isMailto = href.startsWith("mailto:");

  if (isInternal) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  if (isMailto) {
    return (
      <a className={combinedClasses} href={href}>
        {content}
      </a>
    );
  }

  return (
    <a
      className={combinedClasses}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  );
}

export default LinkButton;
