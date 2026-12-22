"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maxDate = exports.minDate = exports.totalDays = void 0;
exports.ordinal = ordinal;
exports.fromOrdinal = fromOrdinal;
const months_1 = require("../../data/months");
const validators_1 = require("../validators");
const offsets = [0];
for (const row of months_1.months)
    for (const days of row)
        offsets.push(offsets[offsets.length - 1] + days);
exports.totalDays = offsets[offsets.length - 1];
exports.minDate = Object.freeze({
    year: 2000,
    month: 1,
    day: 1,
});
exports.maxDate = Object.freeze({
    year: 1999 + months_1.months.length,
    month: 12,
    day: months_1.months[months_1.months.length - 1][11],
});
function ordinal(d) {
    if (!(0, validators_1.isValidBS)(d))
        throw new RangeError("Invalid BS date or outside 2000–2090 BS");
    return offsets[(d.year - 2000) * 12 + d.month - 1] + d.day - 1;
}
function fromOrdinal(n) {
    if (!Number.isInteger(n) || n < 0 || n >= exports.totalDays)
        throw new RangeError("Outside 2000–2090 BS");
    let lo = 0, hi = offsets.length - 1;
    while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (offsets[mid] <= n)
            lo = mid;
        else
            hi = mid;
    }
    return {
        year: 2000 + Math.floor(lo / 12),
        month: (lo % 12) + 1,
        day: n - offsets[lo] + 1,
    };
}
