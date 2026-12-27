import SectionHeading from "./SectionHeading";
import LinkButton from "./LinkButton";
import type { SiteInfo } from "../types";

type ContactProps = Pick<SiteInfo, "contacttext" | "email">;

function Contact({ contacttext, email }: ContactProps) {
  return (
    <section
      id="contact"
      className="max-w-5xl my-40 mx-auto flex justify-center items-center md:min-h-screen"
    >
      <div className="flex flex-col justify-center items-center mx-6 xs:mx-14">
        <SectionHeading title="Contact" />

        {contacttext && (
          <p className="max-w-xl text-justify mb-10">{contacttext}</p>
        )}
        {email && (
          <LinkButton href={`mailto:${email}`}>Let&apos;s Chat</LinkButton>
        )}
      </div>
    </section>
  );
}

export default Contact;
