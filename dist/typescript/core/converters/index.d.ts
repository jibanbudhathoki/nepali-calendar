import type { CivilDate } from "../../types/index.js";
export * from "./ordinal.js";
export declare function adToBs(d: CivilDate): CivilDate;
export declare function bsToAd(d: CivilDate): CivilDate;
export declare function today(now?: Date): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
//# sourceMappingURL=index.d.ts.map