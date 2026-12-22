import { groups, names, pathFor, supports } from "../../lib/routes";
import { descriptions } from "../../lib/descriptions";
import { Icon } from "../../components/Controls";
export default function Guides({ v }) {
  return Object.entries(groups).map(([title, items]) => (
    <section className="listing" key={title}>
      <h2>{title}</h2>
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
