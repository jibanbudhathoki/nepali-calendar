import { latest, versions, repo, pathFor } from "../../lib/routes";
import { Icon } from "../../components/Controls";
export default function Versions() {
  return versions.map((ver) => (
    <section key={ver} className="listing">
      <h2>
        v{ver} · {ver === latest ? "Latest" : "Previous"}
      </h2>
      <p>
        {ver === latest
          ? "Offline conversion through 2100 BS and bilingual festival listings for 2075–2083 BS."
          : ver === "2.0.0"
          ? "Web, mobile and native platform packages, multiple selection, events and customizable controls."
          : "Original React Native, Expo and JavaScript APIs with single and range pickers."}
      </p>
      <a href={pathFor("guides", ver)}>
        Read v{ver} guides <Icon name="arrow" />
      </a>
      <a href={repo + "/releases/tag/v" + ver}>
        GitHub release <Icon name="up" />
      </a>
    </section>
  ));
}
