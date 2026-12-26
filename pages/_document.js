import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="scroll-smooth scroll-pt-24">
      <Head>
        <link rel="icon" href="/7.svg" />
      </Head>
      <body className="bg-primary_black text-primary_grey">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
