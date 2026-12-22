"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maxDate = exports.minDate = exports.totalDays = void 0;
exports.fromOrdinal = fromOrdinal;
exports.ordinal = ordinal;
const months_1 = require("../../data/months");
const validators_1 = require("../validators");
// A direct day-to-month index costs two bytes per supported day. Each
// conversion uses a single indexed lookup, including at BS year boundaries.
const lengths = months_1.months.flat();
exports.totalDays = lengths.reduce((sum, length) => sum + length, 0);
const owner = new Uint16Array(exports.totalDays);
const start = new Uint32Array(lengths.length);
let cursor = 0;
lengths.forEach((length, month) => {
    start[month] = cursor;
    owner.fill(month, cursor, cursor + length);
    cursor += length;
});
function fromOrdinal(n) {
    if (!Number.isInteger(n) || n < 0 || n >= exports.totalDays)
        throw new RangeError("Outside supported BS calendar");
    const index = owner[n];
    return {
        year: 2000 + Math.trunc(index / 12),
        month: 1 + (index % 12),
        day: 1 + n - start[index],
    };
}
exports.minDate = Object.freeze(fromOrdinal(0));
exports.maxDate = Object.freeze(fromOrdinal(exports.totalDays - 1));
function ordinal(date) {
    if (!date ||
        !Number.isInteger(date.day) ||
        date.day < 1 ||
        date.day > (0, validators_1.daysInMonth)(date.year, date.month))
        throw new RangeError("Invalid BS date");
    return start[12 * (date.year - exports.minDate.year) + date.month - 1] + date.day - 1;
}
