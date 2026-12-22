import "../styles/tailwind.css";
import "np-calendar/styles.css";
import "../styles/site.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${GeistSans.style.fontFamily};
          --font-mono: ${GeistMono.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
