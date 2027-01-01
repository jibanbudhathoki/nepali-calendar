"use strict";

import { useRef, useEffect } from "react";
import { useDatePicker } from "../../../hooks/useDatePicker.js";
import { themeProps } from "../../themes/index.js";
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
  const presentation = p.presentation ?? "inline";
  const trigger = useRef(null);
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    if (!open) return;
    el?.showModal();
    const button = trigger.current;
    return () => {
      el?.close();
      button?.focus();
    };
  }, [open, presentation]);
  const close = () => setOpen(false);
  const panel = /*#__PURE__*/_jsxs("div", {
    children: [/*#__PURE__*/_jsxs("div", {
      className: "nc-head",
      children: [canSwitch && ["bs", "ad"].map(tab => /*#__PURE__*/_jsx("button", {
        type: "button",
        "aria-pressed": view === tab,
        style: {
          color: view === tab ? "var(--nc-accent)" : "inherit",
          fontWeight: view === tab ? 800 : 400
        },
        onClick: () => setTab(tab),
        children: tab.toUpperCase()
      }, tab)), /*#__PURE__*/_jsx("button", {
        type: "button",
        style: {
          gridColumn: 3,
          width: "max-content",
          justifySelf: "end"
        },
        onClick: close,
        children: done
      })]
    }), /*#__PURE__*/_jsx(NepaliCalendar, {
      ...calendar
    })]
  });
  return /*#__PURE__*/_jsxs("div", {
    className: "nc nc-picker",
    ...themeProps(p),
    onKeyDown: e => {
      if (e.key === "Escape" && !e.defaultPrevented) close();
    },
    children: [/*#__PURE__*/_jsx("button", {
      ref: trigger,
      type: "button",
      className: "nc-trigger",
      "aria-expanded": open,
      onClick: () => setOpen(!open),
      children: label
    }), open && (presentation === "inline" ? panel : /*#__PURE__*/_jsx("dialog", {
      ref: dialog,
      className: "nc nc-sheet",
      ...themeProps(p),
      style: {
        ...themeProps(p).style,
        ...(presentation === "modal" ? {
          inset: 0,
          margin: "auto",
          borderRadius: 20
        } : {})
      },
      "aria-label": label,
      onCancel: close,
      children: panel
    }))]
  });
}
//# sourceMappingURL=Universal.js.map