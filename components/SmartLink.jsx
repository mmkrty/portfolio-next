import Link from "next/link";

function SmartLink({ href = "#", children, ...props }) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  const isExternal = /^https?:\/\//i.test(href);

  if (isInternal) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

export default SmartLink;
