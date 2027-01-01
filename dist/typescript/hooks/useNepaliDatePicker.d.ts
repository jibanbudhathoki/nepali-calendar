import { type CalendarDate } from "../core/index.js";
import type { SingleDateProps } from "../types/calendar.js";
export type DateSelectProps = Omit<SingleDateProps, "onDateSelect" | "renderDay"> & {
    onChange?: (date: CalendarDate) => void;
};
export type DateOption = {
    value: number;
    label: string;
    disabled: boolean;
};
export type DatePart = "year" | "month" | "day";
/** All options use one-based BS values. Changing year or month previews a new list of days. */
export declare function useNepaliDatePicker(props?: DateSelectProps): {
    year: number;
    month: number;
    day: number | null;
    years: {
        value: number;
        label: string;
        disabled: boolean;
    }[];
    months: {
        value: number;
        label: string;
        disabled: boolean;
    }[];
    days: {
        value: number;
        label: string;
        disabled: boolean;
    }[];
    fields: readonly [{
        readonly part: "year";
        readonly options: {
            value: number;
            label: string;
            disabled: boolean;
        }[];
        readonly value: number;
    }, {
        readonly part: "month";
        readonly options: {
            value: number;
            label: string;
            disabled: boolean;
        }[];
        readonly value: number;
    }, {
        readonly part: "day";
        readonly options: {
            value: number;
            label: string;
            disabled: boolean;
        }[];
        readonly value: number | null;
    }];
    labels: {
        year: string;
        month: string;
        day: string;
    };
    choose: (part: DatePart, value: number) => boolean;
    selected: Readonly<{
        year: number;
        month: number;
        day: number;
    }> | null | undefined;
    nav: {
        year: number;
        month: number;
        days: (CalendarDate | null)[];
        jump: (d: import("../index.js").CivilDate) => void;
        lower: Readonly<{
            year: number;
            month: number;
            day: number;
        }>;
        upper: Readonly<{
            year: number;
            month: number;
            day: number;
        }>;
        names: {
            en: string[];
            ne: string[];
        };
        ad: boolean;
        anchor: Readonly<{
            year: number;
            month: number;
            day: number;
        }>;
        now: Readonly<{
            year: number;
            month: number;
            day: number;
        }>;
        canPrevious: boolean;
        canNext: boolean;
        goTo: (date: import("../index.js").CivilDate) => void;
        previousMonth: () => void;
        nextMonth: () => void;
        goToToday: () => void;
        inBounds: (date: import("../index.js").CivilDate) => boolean;
    };
    stateFor: (date: CalendarDate) => import("../index.js").DayState;
};
//# sourceMappingURL=useNepaliDatePicker.d.ts.map