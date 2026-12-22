"use strict";

import { useNepaliDatePicker } from "../../../hooks/useNepaliDatePicker.js";
import { themeProps } from "../../themes/index.js";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function NepaliDateSelect(props) {
  const {
    fields,
    labels,
    choose
  } = useNepaliDatePicker(props);
  return /*#__PURE__*/_jsx("div", {
    className: "nc nc-fields",
    ...themeProps(props),
    children: fields.map(({
      options,
      value,
      part
    }) => /*#__PURE__*/_jsxs("label", {
      children: [labels[part], /*#__PURE__*/_jsxs("select", {
        "aria-label": labels[part],
        value: value ?? "",
        onChange: e => choose(part, Number(e.target.value)),
        children: [part === "day" && /*#__PURE__*/_jsx("option", {
          disabled: true,
          value: "",
          children: "\u2014"
        }), options.map(o => /*#__PURE__*/_jsx("option", {
          value: o.value,
          disabled: o.disabled,
          children: o.label
        }, o.value))]
      })]
    }, part))
  });
}
//# sourceMappingURL=DateSelect.js.map