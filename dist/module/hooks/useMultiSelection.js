"use strict";

import { useState } from "react";
import { ordinal } from "../core/index.js";
export function useMultiSelection({
  value,
  onChange
}) {
  const [local, setLocal] = useState([]);
  const dates = value ?? local;
  function toggle({
    bs
  }) {
    const others = dates.filter(d => ordinal(d) !== ordinal(bs));
    const next = others.length === dates.length ? [...others, bs].sort((a, b) => ordinal(a) - ordinal(b)) : others;
    setLocal(next);
    onChange?.(next);
  }
  return {
    dates,
    toggle
  };
}
//# sourceMappingURL=useMultiSelection.js.map