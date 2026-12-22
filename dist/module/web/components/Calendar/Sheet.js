"use strict";

import { useRef, useEffect } from "react";
import { NepaliCalendar } from "./index.js";
import { themeProps } from "../../themes/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliCalendarSheet({
  visible,
  onClose,
  onDateSelect,
  ...props
}) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el || !visible) return;
    el.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = before;
    };
  }, [visible]);
  const ne = props.language === "ne";
  return /*#__PURE__*/_jsx("dialog", {
    ref: dialog,
    className: "nc nc-sheet",
    ...themeProps(props),
    "aria-label": ne ? "मिति छान्नुहोस्" : "Select date",
    onCancel: e => {
      e.preventDefault();
      onClose();
    },
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    },
    children: /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsx("button", {
        type: "button",
        className: "nc-close",
        onClick: onClose,
        children: ne ? "बन्द गर्नुहोस्" : "Close"
      }), visible && /*#__PURE__*/_jsx(NepaliCalendar, {
        ...props,
        onDateSelect: d => {
          onDateSelect?.(d);
          onClose();
        }
      })]
    })
  });
}
//# sourceMappingURL=Sheet.js.map