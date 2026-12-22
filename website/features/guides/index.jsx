import { useLocale } from "../../lib/locale";
import { groups, supports } from "../../lib/routes";
import { Icon } from "../../components/Controls";
export default function Guides({ v }) {
  const { pathFor, names, descriptions, group } = useLocale();
  return Object.entries(groups).map(([title, items]) => (
    <section className="listing" key={title}>
      <h2>{group(title)}</h2>
      {items
        .filter((s) => s !== "guides" && supports(s, v))
        .map((s) => (
          <a key={s} href={pathFor(s, v)}>
            <div>
              <strong>{names[s]}</strong>
              <p>{descriptions[s]}</p>
            </div>
            <Icon name="arrow" />
          </a>
        ))}
    </section>
  ));
}
