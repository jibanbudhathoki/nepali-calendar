import { root } from "../lib/routes";
import Document, { Html, Head, Main, NextScript } from "next/document";
export default class SiteDocument extends Document {
  render() {
    const { __NEXT_DATA__ } = this.props;
    return (
      <Html lang={__NEXT_DATA__.props.pageProps.lang || "en"}>
        <Head>
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href={root + "/favicon-32.png"}
          />
          <link
            rel="icon"
            type="image/svg+xml"
            sizes="any"
            href={root + "/icon.svg?v=mountain"}
          />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href={root + "/apple-touch-icon.png"}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `try{document.documentElement.dataset.theme=localStorage.getItem('np-theme')||'light'}catch{}`,
            }}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
