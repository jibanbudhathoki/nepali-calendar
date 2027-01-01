"use strict";

import { Modal, Pressable, View, Text, ScrollView } from "react-native";
import { useDatePicker } from "../../hooks/useDatePicker.js";
import { useColors } from "../../hooks/useColors.js";
import { NepaliCalendar } from "../Calendar/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function EnglishDatePicker(p) {
  return /*#__PURE__*/_jsx(DatePicker, {
    ...p,
    calendarType: "ad"
  });
}
export function NeplaiDatePicker(p) {
  return /*#__PURE__*/_jsx(DatePicker, {
    ...p,
    calendarType: "bs"
  });
}
export function DatePicker(p) {
  const {
    open,
    setOpen,
    view,
    setTab,
    calendar,
    label,
    canSwitch,
    done
  } = useDatePicker(p);
  const c = useColors(p);
  const presentation = p.presentation ?? "inline";
  const close = () => setOpen(false);
  const panel = /*#__PURE__*/_jsxs(View, {
    style: {
      backgroundColor: c.surface,
      padding: 8,
      borderRadius: 16
    },
    children: [/*#__PURE__*/_jsxs(View, {
      style: {
        flexDirection: "row",
        alignItems: "center"
      },
      children: [canSwitch && ["bs", "ad"].map(tab => /*#__PURE__*/_jsx(Pressable, {
        accessibilityRole: "button",
        accessibilityState: {
          selected: view === tab
        },
        onPress: () => setTab(tab),
        style: {
          padding: 14,
          borderRadius: 12,
          backgroundColor: view === tab ? c.accent : c.surface
        },
        children: /*#__PURE__*/_jsx(Text, {
          style: {
            color: view === tab ? c.onAccent : c.ink
          },
          children: tab.toUpperCase()
        })
      }, tab)), /*#__PURE__*/_jsx(Pressable, {
        accessibilityRole: "button",
        style: {
          marginLeft: "auto",
          padding: 14
        },
        onPress: close,
        children: /*#__PURE__*/_jsx(Text, {
          style: {
            color: c.accent
          },
          children: done
        })
      })]
    }), /*#__PURE__*/_jsx(NepaliCalendar, {
      ...calendar
    })]
  });
  return /*#__PURE__*/_jsxs(View, {
    children: [/*#__PURE__*/_jsx(Pressable, {
      accessibilityRole: "button",
      accessibilityState: {
        expanded: open
      },
      onPress: () => setOpen(!open),
      style: {
        padding: 14,
        backgroundColor: c.surface,
        borderWidth: 1,
        borderColor: c.soft,
        borderRadius: 12
      },
      children: /*#__PURE__*/_jsx(Text, {
        style: {
          color: c.ink
        },
        children: label
      })
    }), open && (presentation === "inline" ? panel : /*#__PURE__*/_jsx(Modal, {
      transparent: true,
      animationType: presentation === "sheet" ? "slide" : "fade",
      onRequestClose: close,
      children: /*#__PURE__*/_jsx(View, {
        style: {
          flex: 1,
          backgroundColor: "#0007",
          justifyContent: presentation === "sheet" ? "flex-end" : "center",
          padding: presentation === "sheet" ? 0 : 16
        },
        children: /*#__PURE__*/_jsx(ScrollView, {
          style: {
            flexGrow: 0,
            maxHeight: "90%"
          },
          children: panel
        })
      })
    }))]
  });
}
//# sourceMappingURL=Universal.js.map