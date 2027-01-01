import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import {
  EnglishDatePicker,
  NeplaiDatePicker,
  DatePicker,
  adToBs,
} from "../src";
const leap = { year: 2024, month: 2, day: 29 };
test("AD leap day, year jump and limits", () => {
  const change = jest.fn();
  const ui = render(
    <EnglishDatePicker
      initialMonth={leap}
      minDate={leap}
      onChange={change}
      presentation="modal"
    />,
  );
  fireEvent.press(ui.getByText("Select date"));
  fireEvent.press(ui.getByLabelText(/^2024-02-28/));
  expect(change).not.toHaveBeenCalled();
  fireEvent.press(ui.getByText("February 2024"));
  fireEvent.press(ui.getByText("2025"));
  fireEvent.press(ui.getByText("March"));
  expect(ui.getByText("March 2025")).toBeTruthy();
  fireEvent.press(ui.getByText("March 2025"));
  fireEvent.press(ui.getByText("2024"));
  fireEvent.press(ui.getByText("February"));
  fireEvent.press(ui.getByLabelText(/^2024-02-29/));
  expect(change).toHaveBeenCalledWith(
    expect.objectContaining({ ad: leap, bs: adToBs(leap) }),
  );
});
test("a range survives a calendar switch", () => {
  const change = jest.fn();
  const ui = render(
    <DatePicker
      initialMonth={adToBs({ ...leap, day: 1 })}
      defaultCalendar="ad"
      mode="range"
      onChange={change}
    />,
  );
  fireEvent.press(ui.getByText("Select date"));
  fireEvent.press(ui.getByLabelText(/^2024-02-29/));
  fireEvent.press(ui.getByText("BS"));
  fireEvent.press(ui.getByLabelText(/, 2024-02-27/));
  expect(change.mock.calls[1][0].map((d) => d.ad.day)).toEqual([27, 29]);
});
test("BS alias, sheet, localized labels and multi toggle", () => {
  const change = jest.fn();
  const ui = render(
    <NeplaiDatePicker
      initialMonth={adToBs(leap)}
      presentation="sheet"
      language="ne"
      mode="multiple"
      onChange={change}
    />,
  );
  fireEvent.press(ui.getByText("मिति छान्नुहोस्"));
  fireEvent.press(ui.getByLabelText(/, 2024-02-29/));
  fireEvent.press(ui.getByLabelText(/, 2024-02-29/));
  expect(change).toHaveBeenLastCalledWith([]);
});
