import { useLocale } from "../../lib/locale";
import { useState } from "react";
import {
  SiJavascript,
  SiReact,
  SiExpo,
  SiNextdotjs,
  SiFlutter,
  SiAndroid,
  SiSwift,
  SiBlazor,
} from "react-icons/si";
import { FiPause, FiPlay } from "react-icons/fi";

import { groups, supports } from "../../lib/routes";
import styles from "./PlatformSupport.module.css";

const logos = {
  core: SiJavascript,
  mobile: SiReact,
  expo: SiExpo,
  react: SiReact,
  nextjs: SiNextdotjs,
  flutter: SiFlutter,
  android: SiAndroid,
  ios: SiSwift,
  dotnet: SiBlazor,
};

export default function PlatformSupport({ version }) {
  const { pathFor, names, t } = useLocale();
  const [paused, setPaused] = useState(false);
  const Control = paused ? FiPlay : FiPause;
  const platforms = ["core", ...groups.Platforms].filter((slug) =>
    supports(slug, version),
  );
  // Keep at least one viewport of links beyond the loop boundary, even for v1.
  const copies = 1 + Math.ceil(9 / platforms.length);
  return (
    <section
      aria-labelledby="platform-heading"
      className={`${styles.section} platforms flex flex-col gap-2 py-4 min-[1061px]:flex-row min-[1061px]:items-center min-[1061px]:gap-6`}
      data-paused={paused}
    >
      <div className="flex shrink-0 items-center justify-between gap-2">
        <h2 id="platform-heading">
          {t("Platform support", "समर्थित प्लेटफर्महरू")}
        </h2>
        <button
          className={styles.control}
          aria-label={
            paused
              ? t("Resume platform scrolling", "सूची फेरि चलाउनुहोस्")
              : t("Pause platform scrolling", "सूची रोक्नुहोस्")
          }
          onClick={() => setPaused(!paused)}
        >
          <Control size={15} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.window}>
        <div
          className={styles.track}
          style={{
            "--step": -100 / copies + "%",
            "--duration": platforms.length * 4 + "s",
          }}
        >
          {Array.from({ length: copies }, (_, copy) => (
            <div
              className={styles.group}
              key={copy}
              aria-hidden={copy > 0 || undefined}
            >
              {platforms.map((slug) => {
                const Logo = logos[slug];
                return (
                  <a
                    key={slug}
                    data-platform={slug}
                    href={pathFor(slug, version)}
                    tabIndex={copy ? -1 : undefined}
                  >
                    <Logo aria-hidden="true" size={21} />
                    {slug === "core" ? "JavaScript" : names[slug]}
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
