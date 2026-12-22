import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import {
  NepaliDateInput,
  NepaliCalendarSheet,
  NepaliWeekCalendar,
  NepaliCalendar,
  NepaliMultiDatePicker,
} from "../src";
const first = { year: 2083, month: 1, day: 1 };
test("multi-select keeps sorted dates and toggles off", () => {
  const change = jest.fn();
  const v = render(
    <NepaliMultiDatePicker initialMonth={first} onChange={change} />,
  );
  const press = (n) =>
    fireEvent.press(v.getByLabelText(new RegExp("^" + n + " Baisakh ")));
  press(2);
  press(1);
  expect(change).toHaveBeenLastCalledWith([first, { ...first, day: 2 }]);
  press(2);
  expect(change).toHaveBeenLastCalledWith([first]);
});
test("week spans new year and moves seven days", () => {
  const v = render(<NepaliWeekCalendar initialMonth={first} />);
  expect(v.getByLabelText(/Chaitra 2082, 2026-04-13/)).toBeTruthy();
  fireEvent.press(v.getByLabelText("Next week"));
  expect(v.getByLabelText(/^8 Baisakh /)).toBeTruthy();
  fireEvent.press(v.getByLabelText("Previous week"));
  expect(v.getByLabelText(/^1 Baisakh /)).toBeTruthy();
});
test("typed values reject invalid and disabled dates", () => {
  const change = jest.fn();
  const v = render(
    <NepaliDateInput onChange={change} disabledDates={[first]} />,
  );
  const submit = (t) => {
    const field = v.getByLabelText("BS date");
    fireEvent.changeText(field, t);
    fireEvent(field, "endEditing");
  };
  submit("2083-01-32");
  submit("2083-01-01");
  expect(change).not.toHaveBeenCalled();
  submit("२०८३-०१-०२");
  expect(change).toHaveBeenCalledWith(
    expect.objectContaining({ bs: { ...first, day: 2 } }),
  );
});
test("holiday and custom event share an accessible date", () => {
  const v = render(
    <NepaliCalendar
      initialMonth={first}
      showHolidays
      events={[{ date: first, title: "Meeting" }]}
    />,
  );
  expect(v.getByLabelText(/New Year, Meeting/)).toBeTruthy();
});
test("sheet returns day and closes", () => {
  const onClose = jest.fn(),
    onDateSelect = jest.fn();
  const v = render(
    <NepaliCalendarSheet
      visible
      initialMonth={first}
      onClose={onClose}
      onDateSelect={onDateSelect}
    />,
  );
  fireEvent.press(v.getByLabelText(/^1 Baisakh /));
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(onDateSelect).toHaveBeenCalledWith(
    expect.objectContaining({ bs: first }),
  );
});
test("date columns update the valid day list and respect disabled dates", () => {
  const { NepaliDateSelect } = require("../src");
  const onChange = jest.fn();
  const v = render(
    <NepaliDateSelect
      initialMonth={first}
      minDate={first}
      maxDate={{ year: 2084, month: 3, day: 10 }}
      disabledDates={[first]}
      onChange={onChange}
    />,
  );
  fireEvent.press(v.getByLabelText("Day 1"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.press(v.getByLabelText("Month Asar"));
  fireEvent.press(v.getByLabelText("Day 32"));
  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({ bs: { year: 2083, month: 3, day: 32 } }),
  );
  fireEvent.press(v.getByLabelText("Year 2084"));
  fireEvent.press(v.getByLabelText("Day 11"));
  expect(onChange).toHaveBeenCalledTimes(1);
  fireEvent.press(v.getByLabelText("Day 10"));
  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({ bs: { year: 2084, month: 3, day: 10 } }),
  );
});
