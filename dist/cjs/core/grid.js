"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeDate = describeDate;
exports.monthGrid = monthGrid;
exports.weekGrid = weekGrid;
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
