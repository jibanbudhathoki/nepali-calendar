"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.daysInMonth = daysInMonth;
exports.isValidBS = isValidBS;
exports.parseBS = parseBS;
const months_1 = require("../../data/months");
const digits_1 = require("../../utils/digits");
function daysInMonth(year, month) {
    const n = months_1.months[year - 2000]?.[month - 1];
    if (!Number.isInteger(year) || !Number.isInteger(month) || !n)
        throw new RangeError("Invalid or unsupported BS month");
    return n;
}
function isValidBS(d) {
    return (!!d &&
        [d.year, d.month, d.day].every(Number.isInteger) &&
        d.day >= 1 &&
        d.day <= (months_1.months[d.year - 2000]?.[d.month - 1] ?? 0));
}
/** Accept ASCII and Devanagari digits with consistent separators. */
function parseBS(input) {
    const raw = (0, digits_1.asciiDigits)(input.trim());
    const m = /^(\d{4})([-/.])(\d{1,2})\2(\d{1,2})$/.exec(raw);
    if (!m)
        return null;
    const d = { year: +m[1], month: +m[3], day: +m[4] };
    return isValidBS(d) ? d : null;
}
