import { Icon } from "../../components/Controls";
import { repo, pathFor } from "../../lib/routes";
export { default as Creator } from "./Creator";
export default function AboutLinks({ v }) {
  return (
    <section className="listing">
      <a href={repo + "/blob/master/LICENSE"}>
        MIT License <Icon name="up" />
      </a>
      <a href={repo + "/blob/master/NOTICE"}>
        Month data attribution <Icon name="up" />
      </a>
      <a href="https://www.nrb.org.np/contents/uploads/2026/03/Holiday-List-2083-English.pdf">
        Nepal Rastra Bank holiday list (PDF) <Icon name="up" />
      </a>
      <a href={repo + "/issues/new"}>
        Report an issue <Icon name="up" />
      </a>
      <a href={repo + "/blob/master/CONTRIBUTING.md"}>
        Contributing guide <Icon name="up" />
      </a>
      <a href={pathFor("guides", v)}>
        Explore v{v} guides <Icon name="arrow" />
      </a>
    </section>
  );
}
