import Head from "next/head";
import { useRouter } from "next/router";
import { Fira_Code, Heebo } from "@next/font/google";
import { MotionConfig } from "framer-motion";
import "../styles/globals.css";
import { siteConfig } from "../config/site";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SocialLinks from "../components/SocialLinks";

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
});

const heebo = Heebo({
  subsets: ["latin"],
  variable: "--font-heebo",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isStudio = router.pathname.startsWith("/studio");

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${firaCode.variable} ${heebo.variable} font-heebo`}>
        <Head>
          <title>{siteConfig.name}</title>
          <meta
            name="description"
            key="description"
            content={siteConfig.description}
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        {!isStudio && <Navbar />}
        <Component {...pageProps} />
        {!isStudio && (
          <aside aria-label="Social links">
            <SocialLinks className="gap-4 fixed left-0 bottom-32 mt-6 flex-col hidden lg:ml-6 lg:flex" />
          </aside>
        )}
        {!isStudio && <Footer />}
      </div>
    </MotionConfig>
  );
}
