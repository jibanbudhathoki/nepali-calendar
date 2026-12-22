"use strict";

import { useState } from "react";
import { ordinal } from "../core/index.js";
export function useRangeSelection({
  value,
  onChange
}) {
  const [local, setLocal] = useState(null);
  const range = value === undefined ? local : value;
  function select({
    bs
  }) {
    const next = !range || range.end ? {
      start: bs
    } : ordinal(bs) < ordinal(range.start) ? {
      start: bs,
      end: range.start
    } : {
      start: range.start,
      end: bs
    };
    setLocal(next);
    onChange?.(next);
  }
  return {
    range,
    select
  };
}
//# sourceMappingURL=useRangeSelection.js.map