"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addDays = addDays;
exports.differenceInDays = differenceInDays;
exports.addMonths = addMonths;
const ordinal_1 = require("../converters/ordinal");
const validators_1 = require("../validators");
function addDays(d, n) {
    return (0, ordinal_1.fromOrdinal)((0, ordinal_1.ordinal)(d) + n);
}
function differenceInDays(a, b) {
    return (0, ordinal_1.ordinal)(a) - (0, ordinal_1.ordinal)(b);
}
function addMonths(d, n) {
    (0, ordinal_1.ordinal)(d);
    if (!Number.isInteger(n))
        throw new RangeError("Expected integer months");
    const index = d.year * 12 + d.month - 1 + n, year = Math.floor(index / 12), month = (index % 12) + 1;
    return { year, month, day: Math.min(d.day, (0, validators_1.daysInMonth)(year, month)) };
}
