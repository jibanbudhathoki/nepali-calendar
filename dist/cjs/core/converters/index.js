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
exports.bsToAd = bsToAd;
exports.adToBs = adToBs;
exports.today = today;
const ordinal_1 = require("./ordinal");
__exportStar(require("./ordinal"), exports);
const epoch = Date.UTC(1943, 3, 14), dayMs = 86400000;
function utcDay(date) {
    return {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth() + 1,
        day: date.getUTCDate(),
    };
}
function bsToAd(d) {
    return utcDay(new Date(epoch + (0, ordinal_1.ordinal)(d) * dayMs));
}
function adToBs(d) {
    const t = Date.UTC(d.year, d.month - 1, d.day);
    const valid = utcDay(new Date(t));
    if (valid.year !== d.year || valid.month !== d.month || valid.day !== d.day)
        throw new RangeError("Invalid Gregorian date");
    return (0, ordinal_1.fromOrdinal)((t - epoch) / dayMs);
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
