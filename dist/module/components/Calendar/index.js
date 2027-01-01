"use strict";

import { useColors } from "../../hooks/useColors.js";
import { SwipeContext } from "./SwipeContext.js";
import { useContext, useState } from "react";
import { useCalendarModel } from "../../hooks/useCalendarModel.js";
import { MonthJump } from "./MonthJump.js";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { bsToAd, digits, formatBS, iso, weekdays } from "../../core/index.js";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliCalendar(props) {
  const {
    language: lang = "en",
    showEnglishDate = true,
    highlightSaturday = true
  } = props;
  const Swipe = useContext(SwipeContext);
  const c = useColors(props);
  const {
    nav,
    year,
    month,
    now,
    eventsFor,
    stateFor,
    select
  } = useCalendarModel(props);
  const [jump, setJump] = useState(false);
  const ne = lang === "ne";
  const arrow = prev => {
    const disabled = prev ? !nav.canPrevious : !nav.canNext;
    return /*#__PURE__*/_jsx(Pressable, {
      accessibilityRole: "button",
      accessibilityLabel: props.weekly ? prev ? ne ? "अघिल्लो हप्ता" : "Previous week" : ne ? "अर्को हप्ता" : "Next week" : prev ? ne ? "अघिल्लो महिना" : "Previous month" : ne ? "अर्को महिना" : "Next month",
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
  const grid = /*#__PURE__*/_jsxs(_Fragment, {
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
        } = date;
        const {
          events,
          isSelected,
          inRange,
          isToday,
          disabled
        } = stateFor(date);
        const color = isSelected ? c.onAccent : i === 6 && highlightSaturday ? c.weekend : c.ink;
        return /*#__PURE__*/_jsx(Pressable, {
          accessibilityRole: "button",
          accessibilityState: {
            selected: isSelected,
            disabled
          },
          accessibilityLabel: (nav.ad ? iso(ad) : formatBS(bs, lang)) + (showEnglishDate ? ", " + (nav.ad ? formatBS(bs, lang) : iso(ad)) : "") + events.map(e => ", " + e.title).join(""),
          disabled: disabled,
          onPress: () => select(date),
          style: ({
            pressed
          }) => [s.cell, {
            opacity: disabled ? 0.32 : pressed ? 0.65 : 1,
            backgroundColor: isSelected ? c.accent : inRange ? c.range : "transparent",
            borderColor: isToday ? c.accent : "transparent"
          }],
          children: props.renderDay ? props.renderDay({
            events,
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
              children: digits(nav.ad ? ad.day : bs.day, lang)
            }), showEnglishDate && /*#__PURE__*/_jsx(Text, {
              style: {
                fontSize: 11,
                color: isSelected ? c.onAccent : c.soft
              },
              children: nav.ad ? digits(bs.day, lang) : ad.day
            }), events.length > 0 && /*#__PURE__*/_jsx(View, {
              style: {
                flexDirection: "row",
                gap: 3,
                marginTop: 2
              },
              children: events.slice(0, 3).map((event, index) => /*#__PURE__*/_jsx(View, {
                style: {
                  width: 5,
                  height: 5,
                  borderRadius: 3,
                  backgroundColor: isSelected ? c.onAccent : event.color ?? c.accent
                }
              }, index))
            })]
          })
        }, i);
      })
    }, week))]
  });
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
          children: [nav.names[lang][month - 1], " ", digits(year, lang)]
        })
      }), arrow(false)]
    }), jump ? /*#__PURE__*/_jsx(MonthJump, {
      names: nav.names[lang],
      year: year,
      month: month,
      lang: lang,
      min: nav.lower,
      max: nav.upper,
      c: c,
      onSelect: d => {
        nav.jump(d);
        if (d.year === year) setJump(false);
      }
    }) : Swipe ? /*#__PURE__*/_jsx(Swipe, {
      previous: nav.previousMonth,
      next: nav.nextMonth,
      canNext: nav.canNext,
      canPrevious: nav.canPrevious,
      children: grid
    }) : grid, !jump && nav.days.map(d => d && eventsFor(d.bs, d.ad).map((event, i) => /*#__PURE__*/_jsxs(Text, {
      style: {
        color: c.ink,
        padding: 4
      },
      children: [nav.ad ? digits(iso(d.ad), lang) : formatBS(d.bs, lang), " \xB7", " ", event.title]
    }, iso(d.bs) + i))), nav.inBounds(now) && /*#__PURE__*/_jsx(Pressable, {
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
        children: [ne ? "आज" : "Today", " \xB7", " ", nav.ad ? digits(iso(bsToAd(now)), lang) : formatBS(now, lang)]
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
//# sourceMappingURL=index.js.map