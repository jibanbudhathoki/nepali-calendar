import { SwipeProvider } from "np-calendar/animated";
import { useState } from "react";
import { Pressable, ScrollView, Text, View, StatusBar } from "react-native";
import {
  NepaliCalendar,
  NepaliCalendarSheet,
  NepaliDateSelect,
  NepaliDateInput,
  NepaliWeekCalendar,
  NepaliMultiDatePicker,
  NepaliDateRangePicker,
  NepaliDatePicker,
  EnglishDatePicker,
  NeplaiDatePicker,
  DatePicker,
  formatBS,
  today,
  iso,
  bsToAd,
  type DateRange,
  type Language,
} from "np-calendar";
export default function App() {
  const [language, setLanguage] = useState<Language>("ne");
  const [mode, setMode] = useState(0);
  const [dark, setDark] = useState(false);
  const [date, setDate] = useState(() => today());
  const [range, setRange] = useState<DateRange | null>(null);
  const theme = dark ? "dark" : "light";
  const ink = dark ? "#F0FAF8" : "#142F31";
  const [visible, show] = useState(false);
  const props = {
    language,
    theme,
    showHolidays: true,
    events: [
      {
        date: today(),
        title: language === "ne" ? "बैठक" : "Team sync",
        color: "#D99D2A",
      },
    ],
  } as const;
  const ne = language === "ne";
  function chip(label: string, action: () => void, active = false) {
    return (
      <Pressable
        key={label}
        accessibilityRole="button"
        onPress={action}
        style={{
          paddingHorizontal: 14,
          paddingVertical: 12,
          borderRadius: 22,
          backgroundColor: active ? "#16655B" : dark ? "#223447" : "#FFF",
        }}
      >
        <Text style={{ color: active ? "white" : ink, fontWeight: "600" }}>
          {label}
        </Text>
      </Pressable>
    );
  }
  return (
    <SwipeProvider>
      <ScrollView
        style={{ backgroundColor: dark ? "#0A1521" : "#EDF3F0" }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 72,
          paddingBottom: 56,
        }}
      >
        <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
        <View
          style={{ width: "100%", maxWidth: 540, alignSelf: "center", gap: 20 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text
              style={{
                flex: 1,
                color: ink,
                fontSize: 12,
                letterSpacing: 2,
                fontWeight: "800",
              }}
            >
              NEPALI CALENDAR
            </Text>
            {chip(ne ? "EN" : "नेपाली", () => setLanguage(ne ? "en" : "ne"))}
            {chip(dark ? "Light" : "Dark", () => setDark(!dark))}
          </View>
          <View
            style={{
              backgroundColor: "#124F49",
              padding: 22,
              borderRadius: 22,
              gap: 8,
            }}
          >
            <Text style={{ color: "#ADDED2", fontWeight: "600" }}>
              {mode === 2
                ? ne
                  ? "अवधि"
                  : "Date range"
                : ne
                  ? "चयन गरिएको मिति"
                  : "Selected date"}
            </Text>
            <Text style={{ color: "white", fontSize: 26, fontWeight: "700" }}>
              {mode === 2
                ? range
                  ? formatBS(range.start, language) +
                    " – " +
                    (range.end ? formatBS(range.end, language) : "…")
                  : ne
                    ? "सुरु मिति छान्नुहोस्"
                    : "Choose a start date"
                : formatBS(date, language)}
            </Text>
            {mode !== 2 && (
              <Text style={{ color: "#D4EFE6" }}>{iso(bsToAd(date))} AD</Text>
            )}
          </View>
          <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
            {(ne
              ? [
                  "पात्रो",
                  "मिति",
                  "अवधि",
                  "हप्ता",
                  "बहु",
                  "लेख्नुहोस्",
                  "खोल्नुहोस्",
                  "वर्ष · महिना · गते",
                  "ई.सं.",
                  "वि.सं.",
                  "दुवै",
                ]
              : [
                  "Calendar",
                  "Picker",
                  "Range",
                  "Week",
                  "Multiple",
                  "Input",
                  "Sheet",
                  "Year · month · day",
                  "AD",
                  "BS",
                  "Both",
                ]
            ).map((label, i) => chip(label, () => setMode(i), mode === i))}
          </View>
          {mode === 8 ? (
            <EnglishDatePicker
              language={language}
              theme={theme}
              value={bsToAd(date)}
              presentation="modal"
              onChange={({ bs }) => setDate(bs)}
            />
          ) : mode === 9 ? (
            <NeplaiDatePicker
              {...props}
              value={date}
              onChange={({ bs }) => setDate(bs)}
            />
          ) : mode === 10 ? (
            <DatePicker
              {...props}
              calendarType="both"
              presentation="sheet"
              value={date}
              onChange={({ bs }) => setDate(bs)}
            />
          ) : mode === 0 ? (
            <NepaliCalendar
              {...props}
              value={date}
              onDateSelect={(d) => setDate(d.bs)}
            />
          ) : mode === 1 ? (
            <NepaliDatePicker
              {...props}
              value={date}
              onChange={(d) => setDate(d.bs)}
            />
          ) : mode === 3 ? (
            <NepaliWeekCalendar
              {...props}
              value={date}
              onDateSelect={(d) => setDate(d.bs)}
            />
          ) : mode === 4 ? (
            <NepaliMultiDatePicker {...props} />
          ) : mode === 5 ? (
            <NepaliDateInput
              {...props}
              value={date}
              onChange={(d) => setDate(d.bs)}
            />
          ) : mode === 7 ? (
            <NepaliDateSelect
              {...props}
              value={date}
              onChange={(d) => setDate(d.bs)}
            />
          ) : mode === 6 ? (
            <>
              {chip(ne ? "खोल्नुहोस्" : "Open sheet", () => show(true), true)}
              <NepaliCalendarSheet
                {...props}
                visible={visible}
                onClose={() => show(false)}
                value={date}
                onDateSelect={(d) => setDate(d.bs)}
              />
            </>
          ) : (
            <NepaliDateRangePicker
              {...props}
              value={range}
              onChange={setRange}
            />
          )}
          <Text style={{ textAlign: "center", color: ink }}>
            {ne
              ? "महिना वा वर्ष बदल्न शीर्षक थिच्नुहोस्।"
              : "Tap the month heading to change month or year."}
          </Text>
        </View>
      </ScrollView>
    </SwipeProvider>
  );
}
