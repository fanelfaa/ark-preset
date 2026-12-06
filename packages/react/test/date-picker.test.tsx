import { render } from "@testing-library/react";
import { DatePicker, DatePickerBase, datePickerVariants } from "../src/date-picker";

describe("DatePicker", () => {
  it("renders label and placeholder input", () => {
    const { getByText, getByPlaceholderText } = render(
      <DatePicker label="Birth date" placeholder="Pick a date" />,
    );
    expect(getByText("Birth date")).toBeInTheDocument();
    expect(getByPlaceholderText("Pick a date")).toBeInTheDocument();
  });

  it("renders in range mode", () => {
    const { getByText } = render(<DatePicker selectionMode="range" label="Range" />);
    expect(getByText("Range")).toBeInTheDocument();
  });

  it("exposes base parts and variants", () => {
    expect(DatePickerBase).toHaveProperty("Root");
    expect(typeof datePickerVariants).toBe("function");
  });
});
