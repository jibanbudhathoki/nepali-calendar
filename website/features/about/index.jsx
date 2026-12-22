import { useLocale } from "../../lib/locale";
import { Icon } from "../../components/Controls";
import { repo } from "../../lib/routes";
export { default as Creator } from "./Creator";
export default function AboutLinks({ v }) {
  const { t, pathFor } = useLocale();
  return (
    <section className="listing">
      <a href={repo + "/blob/master/LICENSE"}>
        {t("MIT License", "MIT अनुमतिपत्र")} <Icon name="up" />
      </a>
      <a href={repo + "/issues/new"}>
        {t("Report an issue", "समस्या रिपोर्ट गर्नुहोस्")} <Icon name="up" />
      </a>
      <a href={repo + "/blob/master/CONTRIBUTING.md"}>
        {t("Contributing guide", "योगदान निर्देशिका")} <Icon name="up" />
      </a>
      <a href={pathFor("guides", v)}>
        {t("Explore v" + v + " guides", "v" + v + " को निर्देशिका हेर्नुहोस्")}{" "}
        <Icon name="arrow" />
      </a>
    </section>
  );
}
