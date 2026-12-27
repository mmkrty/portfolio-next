import Image from "next/image";
import type { Components } from "react-markdown";
import SmartLink from "./SmartLink";

export const MarkdownComponents: Components = {
  img: ({ src, alt }) => {
    if (typeof src !== "string" || !src) {
      return null;
    }

    return (
      <span className="relative block w-full h-96 my-10 mx-auto">
        <Image
          className="object-contain"
          src={src}
          alt={alt || "Blog post image"}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </span>
    );
  },
  ul: ({ children }) => (
    <ul className="ml-10 py-5 list-disc space-y-5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="ml-10 py-5 list-decimal space-y-5">{children}</ol>
  ),
  h1: ({ children }) => (
    <h2 className="text-5xl py-10 font-bold">{children}</h2>
  ),
  h2: ({ children }) => <h2 className="text-4xl py-8 font-bold">{children}</h2>,
  h3: ({ children }) => <h3 className="text-3xl py-6 font-bold">{children}</h3>,
  h4: ({ children }) => <h4 className="text-2xl py-4 font-bold">{children}</h4>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-l-primary_yellow pl-5 py-5 my-5 wrap-break-word">
      {children}
    </blockquote>
  ),
  em: ({ children }) => (
    <em className="text-white font-semibold">{children}</em>
  ),
  a: ({ href, children }) => {
    if (!href) {
      return <span>{children}</span>;
    }

    return (
      <SmartLink href={href} className="underline">
        {children}
      </SmartLink>
    );
  },
};
