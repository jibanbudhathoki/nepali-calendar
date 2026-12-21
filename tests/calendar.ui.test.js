import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import {
  NepaliCalendar,
  NepaliDatePicker,
  NepaliDateRangePicker,
} from "../src";
const initialMonth = { year: 2083, month: 1, day: 1 };
test("enforces limits and moves months", () => {
  const select = jest.fn();
  const view = render(
    <NepaliCalendar
      initialMonth={initialMonth}
      minDate={{ ...initialMonth, day: 2 }}
      onDateSelect={select}
    />,
  );
  fireEvent.press(view.getByLabelText(/^1 Baisakh /));
  expect(select).not.toHaveBeenCalled();
  fireEvent.press(view.getByLabelText(/^2 Baisakh /));
  expect(select).toHaveBeenCalledWith(
    expect.objectContaining({ ad: { year: 2026, month: 4, day: 15 } }),
  );
  fireEvent.press(view.getByLabelText("Next month"));
  expect(view.getByText("Jestha 2083")).toBeTruthy();
});
test("sorts reverse ranges", () => {
  const select = jest.fn();
  const v = render(
    <NepaliDateRangePicker initialMonth={initialMonth} onChange={select} />,
  );
  fireEvent.press(v.getByLabelText(/^5 Baisakh /));
  fireEvent.press(v.getByLabelText(/^2 Baisakh /));
  expect(select).toHaveBeenLastCalledWith({
    start: { ...initialMonth, day: 2 },
    end: { ...initialMonth, day: 5 },
  });
});
test("opens and closes a Nepali picker", () => {
  const v = render(
    <NepaliDatePicker initialMonth={initialMonth} language="ne" />,
  );
  fireEvent.press(v.getByText("मिति छान्नुहोस्"));
  fireEvent.press(v.getByLabelText(/^१ वैशाख /));
  expect(v.getByText("१ वैशाख २०८३")).toBeTruthy();
  expect(v.queryByLabelText("अर्को महिना")).toBeNull();
});
test("jumps across years and months", () => {
  const v = render(<NepaliCalendar initialMonth={initialMonth} />);
  fireEvent.press(v.getByText("Baisakh 2083"));
  fireEvent.press(v.getByText("2070"));
  fireEvent.press(v.getByText("Chaitra"));
  expect(v.getByText("Chaitra 2070")).toBeTruthy();
  expect(v.getByLabelText(/^1 Chaitra /)).toBeTruthy();
});
