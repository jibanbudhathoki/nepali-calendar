"use strict";

import { useColors } from "../../hooks/useColors.js";
import { TextInput, View, Text } from "react-native";
import { useEffect, useState } from "react";
import { digits, iso, ordinal, parseBS, describeDate } from "../../core/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
//# sourceMappingURL=DateInput.js.map