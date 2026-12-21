import type { CivilDate } from "../../types/index.js";
export * from "./ordinal.js";
export declare function bsToAd(d: CivilDate): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export declare function adToBs(d: CivilDate): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
export declare function today(now?: Date): Readonly<{
    year: number;
    month: number;
    day: number;
}>;
//# sourceMappingURL=index.d.ts.map