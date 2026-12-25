import { siteConfig } from "../config/site";

function BlogHeader() {
  return (
    <section className="min-h-1/2-screen max-w-5xl pt-28 mb-10 mx-auto flex justify-center items-center md:mb-0">
      <div className="mx-6 xs:mx-14 space-y-4">
        <h1 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-white">
          {siteConfig.blog.title}
        </h1>
        {siteConfig.blog.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export default BlogHeader;
