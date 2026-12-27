import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href?: string;
};

function SmartLink({ href = "#", children, ...props }: SmartLinkProps) {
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
