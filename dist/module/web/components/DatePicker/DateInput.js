"use strict";

import { useId } from "react";
import { useDateInput } from "../../../hooks/useDateInput.js";
import { themeProps } from "../../themes/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliDateInput(props) {
  const id = useId();
  const {
    text,
    change,
    error,
    ne,
    submit
  } = useDateInput(props);
  return /*#__PURE__*/_jsxs("div", {
    className: "nc nc-input",
    ...themeProps(props),
    children: [/*#__PURE__*/_jsx("input", {
      type: "text",
      "aria-label": ne ? "नेपाली मिति" : "BS date",
      "aria-invalid": error,
      "aria-describedby": error ? id : undefined,
      placeholder: ne ? "२०८३-०१-०१" : "YYYY-MM-DD",
      value: text,
      onChange: e => change(e.target.value),
      onBlur: submit,
      onKeyDown: e => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }
    }), error && /*#__PURE__*/_jsx("div", {
      id: id,
      role: "alert",
      children: ne ? "मिति अमान्य वा उपलब्ध छैन" : "Invalid or unavailable BS date"
    })]
  });
}
//# sourceMappingURL=DateInput.js.map