import { SwipeContext } from "./SwipeContext";
import { indexEvents, type CalendarEvent } from "./Events";
import { useMemo, useContext } from "react";
import { MonthJump } from "./MonthJump";
import { minDate, maxDate } from "../core";
import { useState, type ReactNode } from "react";
import {
  View,
  Pressable,
  Text,
  StyleSheet,
  useColorScheme,
} from "react-native";
import {
  digits,
  formatBS,
  iso,
  monthNames,
  ordinal,
  weekdays,
  type CivilDate,
  type CalendarDate,
  type Language,
} from "../core";
import {
  useNepaliCalendar,
  type NavigationOptions,
} from "../hooks/useNepaliCalendar";

export const palettes = {
  light: {
    surface: "#FFFFFF",
    ink: "#18243A",
    soft: "#58677C",
    accent: "#11685E",
    onAccent: "#FFFFFF",
    weekend: "#AF304A",
    range: "#D9F3EC",
  },
  dark: {
    surface: "#14212F",
    ink: "#F5F9FF",
    soft: "#B2C1D6",
    accent: "#72E1C7",
    onAccent: "#102C26",
    weekend: "#FF96A7",
    range: "#254A4A",
  },
};
export type DateRange = { start: CivilDate; end?: CivilDate };
export type DayState = {
  events: readonly CalendarEvent[];
  date: CalendarDate;
  isSelected: boolean;
  isToday: boolean;
  disabled: boolean;
  inRange: boolean;
};
export type CalendarProps = NavigationOptions & {
  language?: Language;
  theme?: "light" | "dark" | "system";
  colors?: Partial<typeof palettes.light>;
  value?: CivilDate | null;
  onDateSelect?: (d: CalendarDate) => void;
  showEnglishDate?: boolean;
  highlightSaturday?: boolean;
  disabledDates?: readonly CivilDate[];
  isDateDisabled?: (d: CalendarDate) => boolean;
  renderDay?: (state: DayState) => ReactNode;
  events?: readonly CalendarEvent[];
  showHolidays?: boolean;
  selectedDates?: readonly CivilDate[];
  weekly?: boolean;
  range?: DateRange | null;
};
export function NepaliCalendar(props: CalendarProps) {
  const {
    language: lang = "en",
    theme = "system",
    showEnglishDate = true,
    highlightSaturday = true,
    range,
  } = props;
  const Swipe = useContext(SwipeContext);
  const eventsFor = useMemo(
    () => indexEvents(props.events ?? [], !!props.showHolidays, lang),
    [props.events, props.showHolidays, lang],
  );
  const multiple = props.selectedDates
    ? new Set(props.selectedDates.map(ordinal))
    : null;
  const scheme = useColorScheme();
  const c = {
    ...palettes[
      theme === "system" ? (scheme === "dark" ? "dark" : "light") : theme
    ],
    ...props.colors,
  };
  const [internal, setInternal] = useState<CivilDate>();
  const selected = props.value === undefined ? internal : props.value;
  const nav = useNepaliCalendar(
    {
      ...props,
      initialMonth:
        props.initialMonth ??
        selected ??
        range?.start ??
        props.selectedDates?.[0],
    },
    props.weekly,
  );
  const { year, month, now } = nav;
  const blocked = new Set(props.disabledDates?.map(ordinal));
  const start = range ? ordinal(range.start) : undefined,
    end = range?.end ? ordinal(range.end) : undefined;
  const [jump, setJump] = useState(false);
  const ne = lang === "ne";
  const arrow = (prev: boolean) => {
    const disabled = prev ? !nav.canPrevious : !nav.canNext;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          props.weekly
            ? prev
              ? ne
                ? "अघिल्लो हप्ता"
                : "Previous week"
              : ne
                ? "अर्को हप्ता"
                : "Next week"
            : prev
              ? ne
                ? "अघिल्लो महिना"
                : "Previous month"
              : ne
                ? "अर्को महिना"
                : "Next month"
        }
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={prev ? nav.previousMonth : nav.nextMonth}
        style={s.arrow}
      >
        <Text
          style={{
            color: disabled ? c.soft : c.accent,
            fontSize: 28,
            opacity: disabled ? 0.4 : 1,
          }}
        >
          {prev ? "‹" : "›"}
        </Text>
      </Pressable>
    );
  };
  const grid = (
    <>
      <View style={s.row}>
        {weekdays[lang].map((day, i) => (
          <Text
            key={day}
            style={[
              s.label,
              { color: i === 6 && highlightSaturday ? c.weekend : c.soft },
            ]}
          >
            {day}
          </Text>
        ))}
      </View>
      {Array.from({ length: nav.days.length / 7 }, (_, week) => (
        <View key={week} style={s.row}>
          {nav.days.slice(week * 7, week * 7 + 7).map((date, i) => {
            if (!date) return <View key={i} style={{ flex: 1 }} />;
            const { bs, ad } = date,
              n = ordinal(bs);
            const events = eventsFor(bs, ad);
            const isSelected = multiple
              ? multiple.has(n)
              : range !== undefined
                ? n === start || n === end
                : !!selected && n === ordinal(selected);
            const inRange =
              start !== undefined && end !== undefined && start < n && n < end;
            const isToday = n === ordinal(now);
            const disabled =
              !nav.inBounds(bs) ||
              blocked.has(n) ||
              !!props.isDateDisabled?.(date);
            const color = isSelected
              ? c.onAccent
              : i === 6 && highlightSaturday
                ? c.weekend
                : c.ink;
            return (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected, disabled }}
                accessibilityLabel={
                  formatBS(bs, lang) +
                  (showEnglishDate ? ", " + iso(ad) : "") +
                  events.map((e) => ", " + e.title).join("")
                }
                disabled={disabled}
                onPress={() => {
                  setInternal(bs);
                  props.onDateSelect?.(date);
                }}
                style={({ pressed }) => [
                  s.cell,
                  {
                    opacity: disabled ? 0.32 : pressed ? 0.65 : 1,
                    backgroundColor: isSelected
                      ? c.accent
                      : inRange
                        ? c.range
                        : "transparent",
                    borderColor: isToday ? c.accent : "transparent",
                  },
                ]}
              >
                {props.renderDay ? (
                  props.renderDay({
                    events,
                    date,
                    isSelected,
                    isToday,
                    inRange,
                    disabled,
                  })
                ) : (
                  <>
                    <Text style={{ color, fontWeight: "600", fontSize: 16 }}>
                      {digits(bs.day, lang)}
                    </Text>
                    {showEnglishDate && (
                      <Text
                        style={{
                          fontSize: 11,
                          color: isSelected ? c.onAccent : c.soft,
                        }}
                      >
                        {ad.day}
                      </Text>
                    )}
                    {events.length > 0 && (
                      <View
                        style={{ flexDirection: "row", gap: 3, marginTop: 2 }}
                      >
                        {events.slice(0, 3).map((event, index) => (
                          <View
                            key={index}
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: 3,
                              backgroundColor: isSelected
                                ? c.onAccent
                                : (event.color ?? c.accent),
                            }}
                          />
                        ))}
                      </View>
                    )}
                  </>
                )}
              </Pressable>
            );
          })}
        </View>
      ))}
    </>
  );
  return (
    <View style={[s.panel, { backgroundColor: c.surface }]}>
      <View style={s.row}>
        {arrow(true)}
        <Pressable
          style={{ flex: 1 }}
          accessibilityRole="button"
          accessibilityState={{ expanded: jump }}
          onPress={() => setJump(!jump)}
        >
          <Text
            accessibilityLiveRegion="polite"
            style={[s.title, { color: c.ink }]}
          >
            {monthNames[lang][month - 1]} {digits(year, lang)}
          </Text>
        </Pressable>
        {arrow(false)}
      </View>
      {jump ? (
        <MonthJump
          year={year}
          month={month}
          lang={lang}
          min={props.minDate ?? minDate}
          max={props.maxDate ?? maxDate}
          c={c}
          onSelect={(d) => {
            nav.goTo(d);
            if (d.year === year) setJump(false);
          }}
        />
      ) : Swipe ? (
        <Swipe
          previous={nav.previousMonth}
          next={nav.nextMonth}
          canNext={nav.canNext}
          canPrevious={nav.canPrevious}
        >
          {grid}
        </Swipe>
      ) : (
        grid
      )}
      {!jump &&
        nav.days.map(
          (d) =>
            d &&
            eventsFor(d.bs, d.ad).map((event, i) => (
              <Text key={iso(d.bs) + i} style={{ color: c.ink, padding: 4 }}>
                {formatBS(d.bs, lang)} · {event.title}
              </Text>
            )),
        )}
      {nav.inBounds(now) && (
        <Pressable
          style={s.arrow}
          accessibilityRole="button"
          onPress={() => {
            nav.goToToday();
            setJump(false);
          }}
        >
          <Text style={{ color: c.accent, fontWeight: "700" }}>
            {ne ? "आज" : "Today"} · {formatBS(now, lang)}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  panel: { borderRadius: 20, padding: 8 },
  row: { flexDirection: "row", alignItems: "center" },
  arrow: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    textAlign: "center",
    paddingVertical: 10,
  },
  label: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    paddingVertical: 10,
  },
  cell: {
    flex: 1,
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 4,
  },
});
