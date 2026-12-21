import Head from "next/head";
import { useRouter } from "next/router";
import "../styles/globals.css";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/footer/footer";
import SocialMediaLinks from "../components/socialMediaLinks/socialMediaLinks";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isStudio = router.pathname.startsWith("/studio");

  return (
    <div>
      <Head>
        <title>Hao Chen</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {!isStudio && <Navbar />}
      <Component {...pageProps} />
      {!isStudio && <SocialMediaLinks />}
      {!isStudio && <Footer />}
    </div>
  );
}
