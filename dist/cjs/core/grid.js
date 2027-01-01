"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.englishMonths = void 0;
exports.describeDate = describeDate;
exports.monthGrid = monthGrid;
exports.weekGrid = weekGrid;
exports.gregorianGrid = gregorianGrid;
const converters_1 = require("./converters");
const validators_1 = require("./validators");
function describeDate(bs) {
    return { bs, ad: (0, converters_1.bsToAd)(bs), weekday: ((0, converters_1.ordinal)(bs) + 3) % 7 };
}
function monthGrid(year, month) {
    const first = describeDate({ year, month, day: 1 });
    const length = (0, validators_1.daysInMonth)(year, month);
    return Array.from({ length: Math.ceil((first.weekday + length) / 7) * 7 }, (_, i) => {
        const day = i - first.weekday + 1;
        return day < 1 || day > length
            ? null
            : describeDate({ year, month, day });
    });
}
function weekGrid(anchor) {
    const sunday = (0, converters_1.ordinal)(anchor) - describeDate(anchor).weekday;
    return Array.from({ length: 7 }, (_, i) => sunday + i < 0 || sunday + i >= converters_1.totalDays
        ? null
        : describeDate((0, converters_1.fromOrdinal)(sunday + i)));
}
const converters_2 = require("./converters");
exports.englishMonths = {
    en: "January February March April May June July August September October November December".split(" "),
    ne: "जनवरी फेब्रुअरी मार्च अप्रिल मे जुन जुलाई अगस्ट सेप्टेम्बर अक्टोबर नोभेम्बर डिसेम्बर".split(" "),
};
function gregorianGrid(year, month) {
    const min = (0, converters_1.bsToAd)(converters_2.minDate), max = (0, converters_1.bsToAd)(converters_2.maxDate);
    const start = year === min.year && month === min.month ? min.day : 1;
    const first = describeDate((0, converters_2.adToBs)({ year, month, day: start }));
    const last = year === max.year && month === max.month
        ? max.day
        : new Date(Date.UTC(year, month, 0)).getUTCDate();
    const offset = first.weekday - start + 1;
    return Array.from({ length: Math.ceil((last + offset) / 7) * 7 }, (_, i) => {
        const day = i - offset + 1;
        return day < start || day > last
            ? null
            : describeDate((0, converters_1.fromOrdinal)((0, converters_1.ordinal)(first.bs) + day - start));
    });
}
