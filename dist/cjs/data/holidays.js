"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holidays2083 = void 0;
// Nepal Rastra Bank, Holiday List 2083 English. Dates are AD, not recurring rules.
// https://www.nrb.org.np/contents/uploads/2026/03/Holiday-List-2083-English.pdf
const observances = [
    ["2026-04-14", "Nepali New Year", "नेपाली नयाँ वर्ष"],
    [
        "2026-05-01",
        "Labour Day · Buddha Jayanti · Ubhauli",
        "श्रमिक दिवस · बुद्ध जयन्ती · उभौली",
    ],
    ["2026-05-29", "Republic Day", "गणतन्त्र दिवस"],
    ["2026-08-28", "Janai Purnima", "जनै पूर्णिमा"],
    [
        "2026-08-29",
        "Gai Jatra (Valley and Newar community)",
        "गाईजात्रा (उपत्यका र नेवार समुदाय)",
    ],
    ["2026-09-04", "Krishna Janmashtami", "कृष्ण जन्माष्टमी"],
    ["2026-09-14", "Teej (women)", "तीज (महिला)"],
    ["2026-09-19", "Constitution Day", "संविधान दिवस"],
    [
        "2026-09-25",
        "Indra Jatra (Kathmandu Valley)",
        "इन्द्रजात्रा (काठमाडौं उपत्यका)",
    ],
    ["2026-10-04", "Jitiya (observing women)", "जितिया (मनाउने महिला)"],
    ["2026-10-11", "Ghatasthapana", "घटस्थापना"],
    ["2026-10-17", "Dashain", "दशैं", 7],
    ["2026-11-08", "Tihar", "तिहार", 5],
    ["2026-11-11", "Phalgunanda Jayanti (Kirat)", "फाल्गुनन्द जयन्ती (किरात)"],
    ["2026-11-15", "Chhath", "छठ"],
    [
        "2026-12-03",
        "Disability Day (people with disabilities)",
        "अपाङ्गता दिवस (अपाङ्गता भएका व्यक्ति)",
    ],
    ["2026-12-24", "Udhauli · Yomari Punhi", "उधौली · योमरी पुन्हि"],
    ["2026-12-25", "Christmas", "क्रिसमस"],
    ["2026-12-30", "Tamu Lhosar", "तमु ल्होसार"],
    ["2027-01-11", "Prithvi Jayanti", "पृथ्वी जयन्ती"],
    ["2027-01-15", "Maghe Sankranti", "माघे सङ्क्रान्ति"],
    ["2027-01-30", "Martyrs’ Day", "शहीद दिवस"],
    ["2027-02-07", "Sonam Lhosar", "सोनाम ल्होसार"],
    ["2027-02-19", "Democracy Day", "प्रजातन्त्र दिवस"],
    ["2027-03-06", "Maha Shivaratri", "महाशिवरात्रि"],
    ["2027-03-08", "International Women’s Day", "अन्तर्राष्ट्रिय महिला दिवस"],
    ["2027-03-09", "Gyalpo Lhosar", "ग्याल्पो ल्होसार"],
    ["2027-03-21", "Holi (hills and mountains)", "होली (पहाड र हिमाल)"],
    ["2027-03-22", "Holi (Terai districts)", "होली (तराईका जिल्ला)"],
    ["2027-04-06", "Ghode Jatra (Kathmandu Valley)", "घोडेजात्रा (काठमाडौं उपत्यका)"],
];
exports.holidays2083 = observances.flatMap(([start, en, ne, length = 1]) => Array.from({ length }, (_, i) => ({
    ad: new Date(Date.parse(start + "T00:00:00Z") + i * 86400000)
        .toISOString()
        .slice(0, 10),
    en,
    ne,
})));
