"use strict";

import { Modal, Pressable, Text, TextInput, View, ScrollView, useColorScheme } from "react-native";
import { useEffect, useState } from "react";
import { digits, iso, ordinal, parseBS, describeDate } from "../core/index.js";
import { NepaliCalendar, palettes } from "./Calendar.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliWeekCalendar(props) {
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    weekly: true
  });
}
export function NepaliMultiDatePicker({
  value,
  onChange,
  ...props
}) {
  const [local, setLocal] = useState([]);
  const dates = value ?? local;
  return /*#__PURE__*/_jsx(NepaliCalendar, {
    ...props,
    selectedDates: dates,
    onDateSelect: ({
      bs
    }) => {
      const others = dates.filter(d => ordinal(d) !== ordinal(bs));
      const next = others.length === dates.length ? [...others, bs].sort((a, b) => ordinal(a) - ordinal(b)) : others;
      setLocal(next);
      onChange?.(next);
    }
  });
}
function useColors(props) {
  const system = useColorScheme();
  return {
    ...palettes[props.theme && props.theme !== "system" ? props.theme : system === "dark" ? "dark" : "light"],
    ...props.colors
  };
}
export function NepaliDateInput(props) {
  const {
    value,
    language = "en"
  } = props;
  const [local, setLocal] = useState();
  const current = value === undefined ? local : value;
  const initial = current ? digits(iso(current), language) : "";
  const [text, setText] = useState(initial);
  const [error, setError] = useState(false);
  const c = useColors(props);
  const ne = language === "ne";
  useEffect(() => {
    setText(initial);
    setError(false);
  }, [initial]);
  function submit() {
    if (!text.trim()) {
      setLocal(undefined);
      props.onClear?.();
      setError(false);
      return;
    }
    const bs = parseBS(text);
    if (!bs || props.minDate && ordinal(bs) < ordinal(props.minDate) || props.maxDate && ordinal(bs) > ordinal(props.maxDate) || props.disabledDates?.some(d => ordinal(d) === ordinal(bs)) || props.isDateDisabled?.(describeDate(bs))) {
      setError(true);
      return;
    }
    setError(false);
    setText(digits(iso(bs), language));
    setLocal(bs);
    props.onChange?.(describeDate(bs));
  }
  return /*#__PURE__*/_jsxs(View, {
    children: [/*#__PURE__*/_jsx(TextInput, {
      accessibilityLabel: ne ? "नेपाली मिति" : "BS date",
      placeholder: ne ? "२०८३-०१-०१" : "YYYY-MM-DD",
      placeholderTextColor: c.soft,
      style: {
        borderWidth: 1,
        borderRadius: 12,
        borderColor: error ? c.weekend : c.soft,
        color: c.ink,
        backgroundColor: c.surface,
        padding: 14
      },
      value: text,
      onChangeText: v => {
        setText(v);
        setError(false);
      },
      onEndEditing: submit,
      returnKeyType: "done"
    }), error && /*#__PURE__*/_jsx(Text, {
      accessibilityRole: "alert",
      style: {
        color: c.weekend
      },
      children: ne ? "मिति अमान्य वा उपलब्ध छैन" : "Invalid or unavailable BS date"
    })]
  });
}
export function NepaliCalendarSheet({
  visible,
  onClose,
  onDateSelect,
  ...props
}) {
  const c = useColors(props);
  const label = props.language === "ne" ? "बन्द गर्नुहोस्" : "Close";
  return /*#__PURE__*/_jsx(Modal, {
    visible: visible,
    transparent: true,
    animationType: "slide",
    onRequestClose: onClose,
    children: /*#__PURE__*/_jsxs(View, {
      style: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "#061D2B77"
      },
      children: [/*#__PURE__*/_jsx(Pressable, {
        accessible: false,
        style: {
          flex: 1
        },
        onPress: onClose
      }), /*#__PURE__*/_jsxs(View, {
        accessibilityViewIsModal: true,
        style: {
          maxHeight: "90%",
          backgroundColor: c.surface,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingBottom: 32
        },
        children: [/*#__PURE__*/_jsx(Pressable, {
          accessibilityRole: "button",
          onPress: onClose,
          style: {
            alignSelf: "flex-end",
            padding: 16
          },
          children: /*#__PURE__*/_jsx(Text, {
            style: {
              color: c.accent,
              fontWeight: "700"
            },
            children: label
          })
        }), /*#__PURE__*/_jsx(ScrollView, {
          children: /*#__PURE__*/_jsx(NepaliCalendar, {
            ...props,
            onDateSelect: date => {
              onDateSelect?.(date);
              onClose();
            }
          })
        })]
      })]
    })
  });
}
//# sourceMappingURL=Extras.js.map