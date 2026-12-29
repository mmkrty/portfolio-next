import type { AppProps } from "next/app";
import Head from "next/head";
import { Fira_Code, Heebo } from "next/font/google";
import "../styles/globals.css";
import { siteConfig } from "../config/site";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SocialLinks from "../components/SocialLinks";

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

const heebo = Heebo({
  subsets: ["latin"],
  variable: "--font-heebo-sans",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${firaCode.variable} ${heebo.variable} font-heebo`}>
      <Head>
        <title>{siteConfig.title}</title>
        <meta
          name="description"
          key="description"
          content={siteConfig.description}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />
      <Component {...pageProps} />
      <aside aria-label="Social links">
        <SocialLinks className="gap-4 fixed left-0 bottom-32 mt-6 flex-col hidden lg:ml-6 lg:flex" />
      </aside>
      <Footer />
    </div>
  );
}
