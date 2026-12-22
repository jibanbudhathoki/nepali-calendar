import Demo from "../../components/Demo";
import { pathFor } from "../../lib/routes";
export default function Playground({ v }) {
  return (
    <>
      <Demo full />
      <p>
        Click the month heading to jump to a year and month. Use the arrow keys
        to navigate dates.
      </p>
      <a href={pathFor("pickers", v)}>View picker examples →</a>
    </>
  );
}
