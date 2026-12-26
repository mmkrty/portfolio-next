import Image from "next/image";
import { urlFor } from "../lib/sanity";
import SmartLink from "./SmartLink";

export const RichTextComponents = {
  types: {
    image: ({ value }) => {
      const imageUrl = urlFor(value)?.width(1200).auto("format").url();
      if (!imageUrl) {
        return null;
      }

      return (
        <div className="relative w-full h-96 my-10 mx-auto">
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
      <blockquote className="border-l-4 border-l-primary_yellow pl-5 py-5 my-5 wrap-break-word">
        {children}
      </blockquote>
    ),
  },
  marks: {
    em: ({ children }) => (
      <em className="text-white font-semibold">{children}</em>
    ),
    link: ({ value, children }) => {
      const href = value?.href;
      if (!href) {
        return <span>{children}</span>;
      }

      return (
        <SmartLink href={href} className="underline">
          {children}
        </SmartLink>
      );
    },
  },
};
