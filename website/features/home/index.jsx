import { Today, useNepalToday } from "../../components/Today";
import { formatBS, iso, bsToAd } from "np-calendar/core";
import { Icon, Copy } from "../../components/Controls";
import PlatformSupport from "./PlatformSupport";
import Demo from "../../components/Demo";
import { latest, pathFor } from "../../lib/routes";
import { descriptions } from "../../lib/descriptions";
export default function Home({ v }) {
  const old = v === "1.0.0";
  const date = useNepalToday();
  const command = "npm i np-calendar" + (v !== latest ? "@" + v : "");
  return (
    <main id="main" className="wrap">
      <section className="hero grid min-w-0 items-center min-[841px]:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <div>
          <a className="micro release" href={pathFor("versions", v)}>
            <i />v{v} · {v !== latest ? "Previous" : "Latest"} release{" "}
            <Icon name="up" size={14} />
          </a>
          <h1>
            Nepali
            <br />
            Calendar<span>.</span>
          </h1>
          <Today date={date} />
          <p>
            {old
              ? "Offline Bikram Sambat conversion and date pickers for React Native, Expo and JavaScript."
              : "Bikram Sambat date pickers and offline conversion for web, mobile and native apps."}
          </p>
          <div className="command flex items-center gap-3 rounded-[10px] border border-solid border-rule bg-panel">
            <span>$</span>
            <code>{command}</code>
            <Copy text={command} />
          </div>
          <div className="actions">
            <a className="primary" href={pathFor("installation", v)}>
              Get started <Icon name="arrow" />
            </a>
            <a href={pathFor(v !== latest ? "guides" : "playground", v)}>
              {old ? "Browse guides" : "Open playground"}{" "}
              <Icon name="up" size={16} />
            </a>
          </div>
        </div>
        <div className="visual relative grid min-w-0 place-items-center">
          {old ? (
            <div className="frame legacy rounded-[18px] border border-solid border-rule bg-paper">
              <span className="micro">BS → AD</span>
              <h2 lang="ne">{date && formatBS(date, "ne")}</h2>
              <p>{date && iso(bsToAd(date))}</p>
              <a href={pathFor("core", v)}>Conversion guide →</a>
            </div>
          ) : (
            <Demo initial={date} />
          )}
        </div>
      </section>
      <PlatformSupport version={v} />
      <section className="features grid min-[841px]:grid-cols-3">
        {[
          ["book", "guides", "Browse guides"],
          ["terminal", "core", "Convert dates"],
          ["layers", "custom-ui", "Build custom controls"],
        ].map(([icon, s, title]) => (
          <a key={s} href={pathFor(s, v)}>
            <Icon name={icon} size={24} />
            <h3>
              {title} <Icon name="arrow" />
            </h3>
            <p>{descriptions[s]}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
