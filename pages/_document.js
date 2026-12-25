import { Html, Head, Main, NextScript } from "next/document";
import { siteConfig } from "../config/site";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/7.svg" />
        <meta name="description" content={siteConfig.description} />
      </Head>
      <body className="bg-primary_black text-primary_grey">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
