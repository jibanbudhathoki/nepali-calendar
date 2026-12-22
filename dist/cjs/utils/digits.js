"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digits = digits;
exports.asciiDigits = asciiDigits;
function digits(value, lang = "en") {
    return lang === "ne"
        ? String(value).replace(/\d/g, (n) => "०१२३४५६७८९"[Number(n)])
        : String(value);
}
function asciiDigits(value) {
    return value.replace(/[०-९]/g, (ch) => String("०१२३४५६७८९".indexOf(ch)));
}
