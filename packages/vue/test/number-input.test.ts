import { render } from "@testing-library/vue";
import { NumberInput, NumberInputBase, numberInputVariants } from "../src/number-input";

describe("NumberInput", () => {
  it("renders label, input and the default value", () => {
    const { getByText, getByRole } = render(NumberInput, {
      props: { label: "Quantity" },
      attrs: { defaultValue: "3", class: "my-number" },
    });
    expect(getByText("Quantity")).toBeInTheDocument();
    expect(getByRole("spinbutton")).toHaveValue("3");
    expect(getByText("Quantity").parentElement).toHaveClass("my-number");
  });

  it("disables the input", () => {
    const { getByRole } = render(NumberInput, { attrs: { defaultValue: "5", disabled: true } });
    expect(getByRole("spinbutton")).toBeDisabled();
  });

  it("exposes base parts and variants", () => {
    expect(NumberInputBase).toHaveProperty("TriggerGroup");
    expect(typeof numberInputVariants).toBe("function");
  });
});
