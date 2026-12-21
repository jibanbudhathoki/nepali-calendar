"use strict";

import { MonthJump } from "./MonthJump.js";
import { minDate, maxDate } from "../core/index.js";
import { useState } from "react";
import { View, Pressable, Text, StyleSheet, useColorScheme } from "react-native";
import { digits, formatBS, iso, monthNames, ordinal, weekdays } from "../core/index.js";
import { useNepaliCalendar } from "../hooks/useNepaliCalendar.js";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export const palettes = {
  light: {
    surface: "#FFFFFF",
    ink: "#18243A",
    soft: "#58677C",
    accent: "#11685E",
    onAccent: "#FFFFFF",
    weekend: "#AF304A",
    range: "#D9F3EC"
  },
  dark: {
    surface: "#14212F",
    ink: "#F5F9FF",
    soft: "#B2C1D6",
    accent: "#72E1C7",
    onAccent: "#102C26",
    weekend: "#FF96A7",
    range: "#254A4A"
  }
};
export function NepaliCalendar(props) {
  const {
    language: lang = "en",
    theme = "system",
    showEnglishDate = true,
    highlightSaturday = true,
    range
  } = props;
  const scheme = useColorScheme();
  const c = {
    ...palettes[theme === "system" ? scheme === "dark" ? "dark" : "light" : theme],
    ...props.colors
  };
  const [internal, setInternal] = useState();
  const selected = props.value === undefined ? internal : props.value;
  const nav = useNepaliCalendar({
    ...props,
    initialMonth: props.initialMonth ?? selected ?? range?.start
  });
  const {
    year,
    month,
    now
  } = nav;
  const blocked = new Set(props.disabledDates?.map(ordinal));
  const start = range ? ordinal(range.start) : undefined,
    end = range?.end ? ordinal(range.end) : undefined;
  const [jump, setJump] = useState(false);
  const ne = lang === "ne";
  const arrow = prev => {
    const disabled = prev ? !nav.canPrevious : !nav.canNext;
    return /*#__PURE__*/_jsx(Pressable, {
      accessibilityRole: "button",
      accessibilityLabel: prev ? ne ? "अघिल्लो महिना" : "Previous month" : ne ? "अर्को महिना" : "Next month",
      accessibilityState: {
        disabled
      },
      disabled: disabled,
      onPress: prev ? nav.previousMonth : nav.nextMonth,
      style: s.arrow,
      children: /*#__PURE__*/_jsx(Text, {
        style: {
          color: disabled ? c.soft : c.accent,
          fontSize: 28,
          opacity: disabled ? 0.4 : 1
        },
        children: prev ? "‹" : "›"
      })
    });
  };
  return /*#__PURE__*/_jsxs(View, {
    style: [s.panel, {
      backgroundColor: c.surface
    }],
    children: [/*#__PURE__*/_jsxs(View, {
      style: s.row,
      children: [arrow(true), /*#__PURE__*/_jsx(Pressable, {
        style: {
          flex: 1
        },
        accessibilityRole: "button",
        accessibilityState: {
          expanded: jump
        },
        onPress: () => setJump(!jump),
        children: /*#__PURE__*/_jsxs(Text, {
          accessibilityLiveRegion: "polite",
          style: [s.title, {
            color: c.ink
          }],
          children: [monthNames[lang][month - 1], " ", digits(year, lang)]
        })
      }), arrow(false)]
    }), jump ? /*#__PURE__*/_jsx(MonthJump, {
      year: year,
      month: month,
      lang: lang,
      min: props.minDate ?? minDate,
      max: props.maxDate ?? maxDate,
      c: c,
      onSelect: d => {
        nav.goTo(d);
        if (d.year === year) setJump(false);
      }
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsx(View, {
        style: s.row,
        children: weekdays[lang].map((day, i) => /*#__PURE__*/_jsx(Text, {
          style: [s.label, {
            color: i === 6 && highlightSaturday ? c.weekend : c.soft
          }],
          children: day
        }, day))
      }), Array.from({
        length: nav.days.length / 7
      }, (_, week) => /*#__PURE__*/_jsx(View, {
        style: s.row,
        children: nav.days.slice(week * 7, week * 7 + 7).map((date, i) => {
          if (!date) return /*#__PURE__*/_jsx(View, {
            style: {
              flex: 1
            }
          }, i);
          const {
              bs,
              ad
            } = date,
            n = ordinal(bs);
          const isSelected = range !== undefined ? n === start || n === end : !!selected && n === ordinal(selected);
          const inRange = start !== undefined && end !== undefined && start < n && n < end;
          const isToday = n === ordinal(now);
          const disabled = !nav.inBounds(bs) || blocked.has(n) || !!props.isDateDisabled?.(date);
          const color = isSelected ? c.onAccent : i === 6 && highlightSaturday ? c.weekend : c.ink;
          return /*#__PURE__*/_jsx(Pressable, {
            accessibilityRole: "button",
            accessibilityState: {
              selected: isSelected,
              disabled
            },
            accessibilityLabel: formatBS(bs, lang) + (showEnglishDate ? ", " + iso(ad) : ""),
            disabled: disabled,
            onPress: () => {
              setInternal(bs);
              props.onDateSelect?.(date);
            },
            style: ({
              pressed
            }) => [s.cell, {
              opacity: disabled ? 0.32 : pressed ? 0.65 : 1,
              backgroundColor: isSelected ? c.accent : inRange ? c.range : "transparent",
              borderColor: isToday ? c.accent : "transparent"
            }],
            children: props.renderDay ? props.renderDay({
              date,
              isSelected,
              isToday,
              inRange,
              disabled
            }) : /*#__PURE__*/_jsxs(_Fragment, {
              children: [/*#__PURE__*/_jsx(Text, {
                style: {
                  color,
                  fontWeight: "600",
                  fontSize: 16
                },
                children: digits(bs.day, lang)
              }), showEnglishDate && /*#__PURE__*/_jsx(Text, {
                style: {
                  fontSize: 11,
                  color: isSelected ? c.onAccent : c.soft
                },
                children: ad.day
              })]
            })
          }, i);
        })
      }, week))]
    }), nav.inBounds(now) && /*#__PURE__*/_jsx(Pressable, {
      style: s.arrow,
      accessibilityRole: "button",
      onPress: () => {
        nav.goToToday();
        setJump(false);
      },
      children: /*#__PURE__*/_jsxs(Text, {
        style: {
          color: c.accent,
          fontWeight: "700"
        },
        children: [ne ? "आज" : "Today", " \xB7 ", formatBS(now, lang)]
      })
    })]
  });
}
const s = StyleSheet.create({
  panel: {
    borderRadius: 20,
    padding: 8
  },
  row: {
    flexDirection: "row",
    alignItems: "center"
  },
  arrow: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    textAlign: "center",
    paddingVertical: 10
  },
  label: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    paddingVertical: 10
  },
  cell: {
    flex: 1,
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 4
  }
});
//# sourceMappingURL=Calendar.js.map