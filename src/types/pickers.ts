import type { palettes } from "../themes";
import type { CivilDate, Language } from "./index";
export type JumpProps = {
  names?: readonly string[];
  year: number;
  month: number;
  min: CivilDate;
  max: CivilDate;
  lang: Language;
  c: typeof palettes.light;
  onSelect: (date: CivilDate) => void;
};
