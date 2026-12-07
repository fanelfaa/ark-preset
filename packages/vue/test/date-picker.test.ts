import { render } from "@testing-library/vue";
import { DatePicker, DatePickerBase, datePickerVariants } from "../src/date-picker";

describe("DatePicker", () => {
  it("renders label and placeholder input", () => {
    const { getByText, getByPlaceholderText } = render(DatePicker, {
      props: { label: "Birth date", placeholder: "Pick a date" },
    });
    expect(getByText("Birth date")).toBeInTheDocument();
    expect(getByPlaceholderText("Pick a date")).toBeInTheDocument();
  });

  it("renders in range mode", () => {
    const { getByText } = render(DatePicker, { props: { selectionMode: "range", label: "Range" } });
    expect(getByText("Range")).toBeInTheDocument();
  });

  it("exposes base parts and variants", () => {
    expect(DatePickerBase).toHaveProperty("Root");
    expect(typeof datePickerVariants).toBe("function");
  });
});

const clearTrigger = (c: HTMLElement) => c.querySelector('[data-part="clear-trigger"]');

describe("DatePicker clearable", () => {
  it.each(["single", "range", "multiple"] as const)("%s mode is opt-in", (selectionMode) => {
    const off = render(DatePicker, { props: { selectionMode } });
    expect(clearTrigger(off.container)).toBeNull();
    const on = render(DatePicker, { props: { selectionMode, clearable: true } });
    expect(clearTrigger(on.container)).not.toBeNull();
  });
});
