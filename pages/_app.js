import Head from "next/head";
import { useRouter } from "next/router";
import { Fira_Code, Heebo } from "@next/font/google";
import { MotionConfig } from "framer-motion";
import "../styles/globals.css";
import { siteConfig } from "../config/site";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SocialMediaLinks from "../components/SocialMediaLinks";

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fira",
});

const heebo = Heebo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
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
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        {!isStudio && <Navbar />}
        <Component {...pageProps} />
        {!isStudio && <SocialMediaLinks />}
        {!isStudio && <Footer />}
      </div>
    </MotionConfig>
  );
}
