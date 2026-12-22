"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holidays2083 = void 0;
exports.holidaysFor = holidaysFor;
exports.observancesFor = observancesFor;
const converters_1 = require("../core/converters");
const formatters_1 = require("../core/formatters");
const listings_1 = require("./listings");
// Gazette 75/67, part 5, pp. 2–6 and the subsequent Bhadra decision.
// See docs/calendar-data.md for the edition, amendments and exclusions.
const records = [
    [1, 1, "Nepali New Year", "नेपाली नयाँ वर्ष"],
    [1, 18, "Labour Day", "श्रमिक दिवस"],
    [1, 18, "Buddha Jayanti · Ubhauli", "बुद्ध जयन्ती · उभौली"],
    [2, 15, "Republic Day", "गणतन्त्र दिवस"],
    [5, 12, "Janai Purnima · Raksha Bandhan", "जनै पूर्णिमा · रक्षाबन्धन"],
    [
        5,
        13,
        "Gai Jatra (Valley and Newar community)",
        "गाईजात्रा (उपत्यका र नेवार समुदाय)",
        "community",
    ],
    [5, 19, "Krishna Janmashtami", "कृष्ण जन्माष्टमी"],
    [5, 19, "Gaura (observing communities)", "गौरा (सम्बन्धित समुदाय)", "community"],
    [5, 23, "Gen Z Martyrs’ Day", "जेनजी सहिद दिवस"],
    [5, 29, "Teej (women employees)", "तीज (महिला कर्मचारी)", "employees"],
    [6, 3, "Constitution Day", "संविधान दिवस"],
    [
        6,
        9,
        "Indra Jatra (Kathmandu Valley)",
        "इन्द्रजात्रा (काठमाडौं उपत्यका)",
        "valley",
    ],
    [
        6,
        18,
        "Jitiya (observing women employees)",
        "जितिया (पर्व मनाउने महिला कर्मचारी)",
        "employees",
    ],
    [6, 25, "Ghatasthapana", "घटस्थापना"],
    [6, 31, "Dashain", "दशैं", "national", 7],
    [7, 22, "Tihar", "तिहार", "national", 5],
    [
        7,
        25,
        "Falgunanda Jayanti (Kirat community)",
        "फाल्गुनन्द जयन्ती (किरात समुदाय)",
        "community",
    ],
    [7, 29, "Chhath", "छठ"],
    [
        8,
        17,
        "Disability Day (employees with disabilities)",
        "अपाङ्गता दिवस (अपाङ्गता भएका कर्मचारी)",
        "employees",
    ],
    [9, 9, "Udhauli · Yomari Punhi", "उधौली · योमरी पुन्हि"],
    [9, 10, "Christmas", "क्रिसमस"],
    [9, 15, "Tamu Lhosar", "तमु ल्होसार"],
    [9, 27, "Prithvi Jayanti", "पृथ्वी जयन्ती"],
    [10, 1, "Maghe Sankranti", "माघे सङ्क्रान्ति"],
    [10, 16, "Martyrs’ Day", "सहिद दिवस"],
    [10, 24, "Sonam Lhosar", "सोनाम ल्होसार"],
    [10, 28, "Basant Panchami (schools)", "वसन्त पञ्चमी (शिक्षण संस्था)", "schools"],
    [11, 7, "Democracy Day", "प्रजातन्त्र दिवस"],
    [11, 22, "Maha Shivaratri", "महाशिवरात्रि"],
    [11, 24, "International Women’s Day", "अन्तर्राष्ट्रिय महिला दिवस"],
    [11, 25, "Gyalpo Lhosar", "ग्याल्पो ल्होसार"],
    [12, 7, "Holi (hills and mountains)", "होली (पहाड र हिमाल)", "hills"],
    [12, 8, "Holi (Terai districts)", "होली (तराईका जिल्ला)", "terai"],
    [
        12,
        23,
        "Ghode Jatra (Kathmandu Valley)",
        "घोडेजात्रा (काठमाडौं उपत्यका)",
        "valley",
    ],
];
exports.holidays2083 = records.flatMap(([month, day, en, ne, scope = "national", duration = 1]) => {
    const first = (0, converters_1.ordinal)({ year: 2083, month, day });
    return Array.from({ length: duration }, (_, i) => {
        const bs = (0, converters_1.fromOrdinal)(first + i);
        return { bs, ad: (0, formatters_1.iso)((0, converters_1.bsToAd)(bs)), en, ne, scope };
    });
});
const byDay = new Map();
for (const record of exports.holidays2083) {
    const day = (0, converters_1.ordinal)(record.bs);
    byDay.set(day, [...(byDay.get(day) ?? []), record]);
}
function holidaysFor(date, scope) {
    // Keep the scoped Gazette register authoritative for 2083.
    const items = date.year === 2083
        ? (byDay.get((0, converters_1.ordinal)(date)) ?? [])
        : observancesFor(date)
            .filter((item) => item.isHoliday)
            .map(({ en, ne }) => ({
            bs: { ...date },
            ad: (0, formatters_1.iso)((0, converters_1.bsToAd)(date)),
            en,
            ne,
            scope: "calendar",
        }));
    return items.filter((h) => scope === undefined || scope === h.scope);
}
/** Source listings include festivals and commemorations. Flags do not imply nationwide closure. */
function observancesFor(date) {
    return (listings_1.listings[(0, converters_1.ordinal)(date)] ?? []).map(([en, ne, flag]) => ({
        en,
        ne,
        isHoliday: flag === 1,
    }));
}
