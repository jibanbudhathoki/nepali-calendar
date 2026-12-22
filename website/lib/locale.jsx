import { createContext, useContext } from "react";
import { names as english, root, pathFor as path } from "./routes";
import { descriptions as enDescriptions } from "./descriptions";

const nepali = {
  ...english,
  home: "गृहपृष्ठ",
  guides: "निर्देशिका",
  installation: "स्थापना",
  core: "मिति रूपान्तरण",
  pickers: "मिति छनोट",
  "custom-ui": "आफ्नै इन्टरफेस",
  events: "कार्यक्रम र बिदा",
  playground: "प्रयोगशाला",
  versions: "संस्करणहरू",
  about: "हाम्रो बारेमा",
};
const headings = {
  "Get started": "सुरु गर्नुहोस्",
  Platforms: "प्लेटफर्महरू",
  "Using the calendar": "पात्रोको प्रयोग",
  Project: "परियोजना",
};
const neDescriptions = {
  about:
    "नेपाली पात्रोका निर्माता जीवन बुढाथोकीलाई चिन्नुहोस् र यो खुला स्रोत परियोजनाले एपमा विक्रम संवत् कसरी जोड्छ भन्ने जान्नुहोस्।",
  guides:
    "पहिले स्थापना गर्नुहोस्। त्यसपछि आफ्नो प्लेटफर्म छान्नुहोस् वा आफ्नै मिति छनोटकर्ता बनाउन सिक्नुहोस्।",
  installation:
    "लाइब्रेरी स्थापना गर्नुहोस्, मोड्युल छान्नुहोस् र पहिलो मिति रूपान्तरण जाँच्नुहोस्।",
  core: "JavaScript वा TypeScript मा इन्टरनेटबिना विक्रम संवत् र इस्वी संवत् बीच मिति बदल्नुहोस्।",
  mobile:
    "एउटै React Native कम्पोनेन्टबाट Android र iOS मा नेपाली पात्रो देखाउनुहोस्।",
  expo: "Expo एपमा अफलाइन नेपाली मिति छान्ने सुविधा थप्नुहोस्।",
  react:
    "किबोर्डबाट पनि चल्ने र स्टेटबाट नियन्त्रण गर्न मिल्ने नेपाली पात्रो बनाउनुहोस्।",
  nextjs:
    "सुरुको महिना सर्भरमा देखाउनुहोस् र छनोट क्लाइन्ट कम्पोनेन्टमा सम्हाल्नुहोस्।",
  android: "Kotlin एपमा नेटिभ पात्रो र मिति छान्ने सुविधा थप्नुहोस्।",
  ios: "Swift Package Manager बाट SwiftUI मा पात्रो र मिति छान्ने प्यानल थप्नुहोस्।",
  dotnet: ".NET 8 Blazor एपमा नेपाली मिति र अवधि छान्ने सुविधा थप्नुहोस्।",
  flutter: "साझा Dart कन्ट्रोलरबाट Material मिति छनोटकर्ता बनाउनुहोस्।",
  pickers: "फारममा एउटा मिति वा अवधि छान्नुहोस्।",
  "custom-ui": "पात्रोका नियम यथावत् राखेर आफ्नै नियन्त्रण बनाउनुहोस्।",
  events:
    "भेटघाट चिन्ह लगाउनुहोस्, बिदा देखाउनुहोस् र अनुपलब्ध मिति छान्न रोक्नुहोस्।",
  playground:
    "छनोटको तरिका फेर्नुहोस्, मिति छान्नुहोस् र इस्वी मितिसँग तुलना गर्नुहोस्।",
  versions: "परियोजनामा स्थापित संस्करणसँग मिल्ने निर्देशिका छान्नुहोस्।",
};
export const Locale = createContext({ lang: "en" });
export const localized = (url, lang) =>
  lang === "ne" ? root + "/ne" + url.slice(root.length) : url;
export function useLocale() {
  const { lang, alternate } = useContext(Locale);
  const ne = lang === "ne";
  return {
    lang,
    ne,
    alternate,
    names: ne ? nepali : english,
    descriptions: ne ? neDescriptions : enDescriptions,
    group: (key) => (ne ? headings[key] : key),
    pathFor: (...args) => localized(path(...args), lang),
    t: (en, np) => (ne ? np : en),
  };
}
