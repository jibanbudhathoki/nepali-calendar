"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digits = void 0;
exports.iso = iso;
exports.formatBS = formatBS;
const digits_1 = require("../../utils/digits");
Object.defineProperty(exports, "digits", { enumerable: true, get: function () { return digits_1.digits; } });
const locales_1 = require("../../locales");
const ordinal_1 = require("../converters/ordinal");
function iso(d) {
    return [
        d.year,
        String(d.month).padStart(2, "0"),
        String(d.day).padStart(2, "0"),
    ].join("-");
}
function formatBS(d, lang = "en") {
    (0, ordinal_1.ordinal)(d);
    return (0, digits_1.digits)(d.day + " " + locales_1.monthNames[lang][d.month - 1] + " " + d.year, lang);
}
