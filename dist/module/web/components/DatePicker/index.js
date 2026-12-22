"use strict";

import { useEffect, useRef, useState } from "react";
import { formatBS } from "../../../core/index.js";
import { NepaliCalendar } from "../Calendar/index.js";
import { themeProps } from "../../themes/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliDatePicker({
  placeholder,
  onChange,
  value,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState();
  const current = value === undefined ? local?.bs : value;
  const root = useRef(null);
  const trigger = useRef(null);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    const outside = e => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return /*#__PURE__*/_jsxs("div", {
    ref: root,
    className: "nc nc-picker",
    ...themeProps(props),
    onKeyDown: e => {
      if (open && e.key === "Escape") {
        e.stopPropagation();
        close();
      }
    },
    children: [/*#__PURE__*/_jsxs("button", {
      type: "button",
      className: "nc-trigger",
      "aria-expanded": open,
      ref: trigger,
      onClick: () => setOpen(!open),
      children: [current ? formatBS(current, props.language) : placeholder ?? (props.language === "ne" ? "मिति छान्नुहोस्" : "Select date"), /*#__PURE__*/_jsx("span", {
        "aria-hidden": true,
        children: "\u2304"
      })]
    }), open && /*#__PURE__*/_jsx(NepaliCalendar, {
      ...props,
      value: current,
      onDateSelect: d => {
        setLocal(d);
        close();
        onChange?.(d);
      }
    })]
  });
}
//# sourceMappingURL=index.js.map