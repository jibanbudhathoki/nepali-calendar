import "../styles/tailwind.css";
import "np-calendar/styles.css";
import "../styles/site.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Locale } from "../lib/locale";
import { useEffect, useState } from "react";
import { root } from "../lib/routes";

export default function App({ Component, pageProps }) {
  const [fallback, setFallback] = useState("en");
  const lang = pageProps.lang || fallback;
  useEffect(() => {
    if (!pageProps.lang && location.pathname.startsWith(root + "/ne/"))
      setFallback("ne");
    document.documentElement.lang = lang;
  }, [lang, pageProps.lang]);
  return (
    <Locale.Provider value={{ lang, alternate: pageProps.alternate }}>
      <style jsx global>{`
        :root {
          --font-sans: ${GeistSans.style.fontFamily};
          --font-mono: ${GeistMono.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </Locale.Provider>
  );
}
