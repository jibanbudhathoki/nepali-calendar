"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adToBs = adToBs;
exports.bsToAd = bsToAd;
exports.today = today;
const ordinal_1 = require("./ordinal");
__exportStar(require("./ordinal"), exports);
// Gregorian arithmetic uses civil day numbers, independent of clocks and DST.
const common = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function length(y, m) {
    if (m === 2 && y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))
        return 29;
    return common[m - 1];
}
function january(year) {
    const n = year - 1;
    return (n * 365 + Math.floor(n / 4) - Math.floor(n / 100) + Math.floor(n / 400));
}
function serial({ year, month, day }) {
    let value = january(year) + day - 1;
    for (let i = 1; i < month; i++)
        value += length(year, i);
    return value;
}
const base = serial({ year: 1943, month: 4, day: 14 });
function adToBs(d) {
    if (!d ||
        ![d.year, d.month, d.day].every(Number.isInteger) ||
        d.year < 1943 ||
        d.year > 2044 ||
        d.month < 1 ||
        d.month > 12 ||
        d.day < 1 ||
        d.day > length(d.year, d.month))
        throw new RangeError("Invalid or unsupported Gregorian date");
    return (0, ordinal_1.fromOrdinal)(serial(d) - base);
}
function bsToAd(d) {
    const value = base + (0, ordinal_1.ordinal)(d);
    // Each supported BS year starts in April and straddles one January.
    const year = d.year - 57 + Number(value >= january(d.year - 56));
    let day = value - january(year) + 1, month = 1;
    while (day > length(year, month)) {
        day -= length(year, month);
        month++;
    }
    return { year, month, day };
}
function today(now = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kathmandu",
        day: "numeric",
        month: "numeric",
        year: "numeric",
    }).formatToParts(now);
    const read = (type) => Number(parts.find((p) => p.type === type)?.value);
    return adToBs({ year: read("year"), month: read("month"), day: read("day") });
}
