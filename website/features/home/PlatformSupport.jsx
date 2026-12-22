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
import { Icon } from "../../components/Controls";
import { groups, names, pathFor, supports } from "../../lib/routes";
import styles from "./PlatformSupport.module.css";

const logos = {
  core: [SiJavascript, "#f7df1e"],
  mobile: [SiReact, "light-dark(#087ea4, #61dafb)"],
  expo: [SiExpo],
  react: [SiReact, "light-dark(#087ea4, #61dafb)"],
  nextjs: [SiNextdotjs],
  flutter: [SiFlutter, "light-dark(#0277bd, #54c5f8)"],
  android: [SiAndroid, "light-dark(#138347, #3ddc84)"],
  ios: [SiSwift, "#f05138"],
  dotnet: [SiBlazor, "light-dark(#512bd4, #af98ff)"],
};

export default function PlatformSupport({ version }) {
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
        <h2 id="platform-heading">Platform support</h2>
        <button
          className={styles.control}
          aria-label={
            paused ? "Resume platform scrolling" : "Pause platform scrolling"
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
                const [Logo, color] = logos[slug];
                return (
                  <a
                    key={slug}
                    href={pathFor(slug, version)}
                    tabIndex={copy ? -1 : undefined}
                  >
                    <Logo
                      aria-hidden="true"
                      size={21}
                      style={{
                        color,
                        background: slug === "core" ? "#111" : undefined,
                      }}
                    />
                    {slug === "core" ? "JavaScript" : names[slug]}
                    <Icon name="up" size={14} />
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
