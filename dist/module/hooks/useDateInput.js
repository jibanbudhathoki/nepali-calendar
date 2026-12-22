"use strict";

import { useEffect, useState } from "react";
import { digits, iso, ordinal, parseBS, describeDate } from "../core/index.js";
export function useDateInput(props) {
  const {
    value,
    language = "en"
  } = props;
  const [local, setLocal] = useState();
  const current = value === undefined ? local : value;
  const initial = current ? digits(iso(current), language) : "";
  const [text, setText] = useState(initial);
  const [error, setError] = useState(false);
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
  return {
    text,
    error,
    ne,
    submit,
    change: next => {
      setText(next);
      setError(false);
    }
  };
}
//# sourceMappingURL=useDateInput.js.map