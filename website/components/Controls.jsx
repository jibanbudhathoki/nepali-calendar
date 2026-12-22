import { useLocale } from "../lib/locale";
import { useRef, useState, useEffect } from "react";
import { root, repo, names, versions, groups, supports } from "../lib/routes";
const icons = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  up: "M6 18 18 6M6 6h12v12",
  copy: "M9 9h11v12H9z M5 15H3V3h11v2",
  done: "M4 12l5 5L20 6",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M5 19 19 5",
  moon: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  down: "m6 9 6 6 6-6",
  book: "M12 20Q7 17 2 19V4q5-2 10 1 5-3 10-1v15q-5-2-10 1V5",
  terminal: "M4 5l7 7-7 7m9 0h8",
  layers: "m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18",
};
export function Icon({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}
export function Copy({ text }) {
  const { t } = useLocale();
  const [state, set] = useState("");
  return (
    <button
      type="button"
      className="icon"
      aria-label={state || t("Copy code", "कोड प्रतिलिपि गर्नुहोस्")}
      title={state || t("Copy code", "कोड प्रतिलिपि गर्नुहोस्")}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set(t("Copied", "प्रतिलिपि भयो"));
        } catch {
          set(t("Select code to copy", "प्रतिलिपि गर्न कोड छान्नुहोस्"));
        }
        setTimeout(() => set(""), 1900);
      }}
    >
      <Icon
        name={state === t("Copied", "प्रतिलिपि भयो") ? "done" : "copy"}
        size={16}
      />
      {state && (
        <span className="tip" role="status">
          {state}
        </span>
      )}
    </button>
  );
}
export function Logo({ v }) {
  const { pathFor, t } = useLocale();
  return (
    <a
      aria-label={t("Nepali Calendar", "नेपाली पात्रो")}
      className="brand"
      href={pathFor("home", v)}
    >
      <img src={root + "/icon.svg?v=mountain"} width="34" height="34" alt="" />
      <span>{t("Nepali Calendar", "नेपाली पात्रो")}</span>
    </a>
  );
}
export function Side({ slug, v }) {
  const { t, pathFor, names, group: groupName } = useLocale();
  return (
    <nav aria-label={t("Guide navigation", "निर्देशिकाका पृष्ठहरू")}>
      {Object.entries(groups).map(([group, items]) => {
        const links = items.filter((s) => supports(s, v));
        return (
          links.length > 0 && (
            <section key={group}>
              <strong>{groupName(group)}</strong>
              {links.map((s) => (
                <a
                  key={s}
                  href={pathFor(s, v)}
                  aria-current={slug === s ? "page" : undefined}
                >
                  {names[s]}
                </a>
              ))}
            </section>
          )
        );
      })}
    </nav>
  );
}
export function Header({ slug, v }) {
  const { names: labels, pathFor, t, ne, alternate } = useLocale();
  const search = useRef(null),
    menu = useRef(null);
  const [q, set] = useState("");
  useEffect(() => {
    function keys(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search.current.showModal();
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  const results = Object.keys(names).filter(
    (s) =>
      supports(s, v) &&
      [names[s], labels[s], s, keywords[s], neKeywords[s]]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <header className="sticky top-0 z-20 border-0 border-b border-solid border-rule bg-paper">
      <div className="wrap bar flex items-center">
        <Logo v={v} />
        <label className="version">
          <select
            aria-label={t("Documentation version", "निर्देशिकाको संस्करण")}
            value={v}
            onChange={(e) => {
              const next = e.target.value;
              location.href = pathFor(
                supports(slug, next) ? slug : "guides",
                next,
              );
            }}
          >
            {versions.map((x) => (
              <option key={x} value={x}>
                v{x}
              </option>
            ))}
          </select>
          <Icon name="down" size={14} />
        </label>
        <nav className="toplinks">
          {["guides", "playground", "versions", "about"]
            .filter((s) => supports(s, v))
            .map((s) => (
              <a
                key={s}
                href={pathFor(s, v)}
                aria-current={slug === s ? "page" : undefined}
              >
                {labels[s]}
              </a>
            ))}
          <a href={repo}>
            GitHub <Icon name="up" size={13} />
          </a>
        </nav>
        <a
          className="language-link"
          lang={ne ? "en" : "ne"}
          hrefLang={ne ? "en" : "ne"}
          href={alternate || (ne ? root + "/" : root + "/ne/")}
          onClick={(e) => {
            if (alternate)
              e.currentTarget.href =
                alternate + location.search + location.hash;
          }}
        >
          {ne ? "English" : "नेपाली"}
        </a>
        <button
          aria-label={t("Search guides", "निर्देशिका खोज्नुहोस्")}
          className="icon"
          onClick={() => search.current.showModal()}
        >
          <Icon name="search" size={20} />
        </button>
        <button
          className="icon"
          aria-label={t(
            "Toggle light and dark theme",
            "उज्यालो वा अँध्यारो मोड बदल्नुहोस्",
          )}
          onClick={() => {
            const el = document.documentElement;
            const mode = el.dataset.theme === "dark" ? "light" : "dark";
            el.dataset.theme = mode;
            try {
              localStorage.setItem("np-theme", mode);
            } catch {}
          }}
        >
          <span className="day">
            <Icon name="moon" size={20} />
          </span>
          <span className="night">
            <Icon name="sun" size={20} />
          </span>
        </button>
        <button
          className="icon menu"
          aria-label={t("Open navigation", "मेनु खोल्नुहोस्")}
          onClick={() => menu.current.showModal()}
        >
          <Icon name="menu" />
        </button>
        <dialog ref={menu} aria-label={t("Navigation", "मेनु")}>
          <button
            className="icon dismiss"
            aria-label={t("Close navigation", "मेनु बन्द गर्नुहोस्")}
            onClick={() => menu.current.close()}
          >
            <Icon name="close" />
          </button>
          <Side slug={slug} v={v} />
          <a href={repo}>GitHub ↗</a>
        </dialog>
        <dialog
          ref={search}
          aria-label={t("Search guides", "निर्देशिका खोज्नुहोस्")}
          onClose={() => set("")}
        >
          <div className="find">
            <Icon name="search" />
            <input
              aria-label={t("Search documentation", "दस्तावेज खोज्नुहोस्")}
              placeholder={t(
                "Search v" + v + " guides",
                "v" + v + " को निर्देशिका खोज्नुहोस्",
              )}
              value={q}
              onChange={(e) => set(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && results.length)
                  location.href = pathFor(results[0], v);
              }}
            />
            <button
              className="icon"
              aria-label={t("Close search", "खोज बन्द गर्नुहोस्")}
              onClick={() => search.current.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          {results.length ? (
            results.map((s) => (
              <a className="result" key={s} href={pathFor(s, v)}>
                {labels[s]}
                <Icon name="arrow" />
              </a>
            ))
          ) : (
            <p>
              {t(
                "No matching guides for v" + v + ".",
                "v" + v + " मा मिल्दो निर्देशिका भेटिएन।",
              )}
            </p>
          )}
        </dialog>
      </div>
    </header>
  );
}
const keywords = {
  core: "BS AD dates convert Gregorian Bikram Sambat arithmetic",
  installation: "npm install package setup migrate upgrade",
  mobile: "Android iOS mobile",
  flutter: "dart material",
  pickers: "range multi select input sheet weekly month year day",
  events: "holidays festivals disabled",
  "custom-ui": "hooks theme style",
  versions: "releases changelog",
  about:
    "Jiban Budhathoki creator maintainer Senior Software Engineer author who built this contribute issues license contact sources",
};

const neKeywords = {
  core: "गणना मिति परिवर्तन विक्रम इस्वी संवत्",
  installation: "स्थापना इन्स्टल",
  mobile: "मोबाइल",
  pickers: "मिति छान्ने दिन महिना वर्ष साता अवधि",
  events: "चाडपर्व बिदा छुट्टी",
  about: "जीवन बुढाथोकी निर्माता सम्पर्क",
  "custom-ui": "शैली रङ डिजाइन",
};
