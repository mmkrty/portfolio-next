import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ArrowLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  href: string;
};

function ArrowLink({
  href,
  children,
  className = "",
  ...props
}: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center font-fira text-lg mt-2 hover:text-primary_yellow transition-colors duration-300 ${className}`.trim()}
      {...props}
    >
      <span className="pr-2 group-hover:pr-4 transition-all ease-in-out duration-300">
        {children}
      </span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6 inline-block"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
        />
      </svg>
    </Link>
  );
}

export default ArrowLink;
