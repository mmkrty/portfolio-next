import Image from "next/image";
import Link from "next/link";
import urlFor from "../lib/urlFor";

export const RichTextComponents = {
  types: {
    image: ({ value }) => {
      const imageUrl = urlFor(value)?.width(1200).auto("format").url();
      if (!imageUrl) {
        return null;
      }

      return (
        <div className="relative w-full h-96 m-10 mx-auto">
          <Image
            className="object-contain"
            src={imageUrl}
            alt={value?.alt || "Blog post image"}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="ml-10 py-5 list-disc space-y-5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="ml-10 py-5 list-decimal space-y-5">{children}</ol>
    ),
  },
  block: {
    h1: ({ children }) => (
      <h2 className="text-5xl py-10 font-bold">{children}</h2>
    ),
    h2: ({ children }) => (
      <h2 className="text-4xl py-8 font-bold">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-3xl py-6 font-bold">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-2xl py-4 font-bold">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-l-purple-500 pl-5 py-5 my-5 break-words">
        {children}
      </blockquote>
    ),
  },
  marks: {
    // Ex. 1: custom renderer for the em / italics decorator
    em: ({ children }) => (
      <em className="text-gray-600 font-semibold">{children}</em>
    ),

    // Ex. 2: rendering a custom `link` annotation
    link: ({ value, children }) => {
      const href = value?.href;
      if (!href) {
        return <span>{children}</span>;
      }

      const isExternal = /^https?:\/\//i.test(href);
      const isInternal = href.startsWith("/") || href.startsWith("#");

      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {children}
          </a>
        );
      }

      if (isInternal) {
        return (
          <Link href={href} className="underline">
            {children}
          </Link>
        );
      }

      return (
        <a href={href} className="underline">
          {children}
        </a>
      );
    },
  },
};
