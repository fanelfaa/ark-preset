import { render } from "@testing-library/svelte";
import { ColorPicker, ColorPickerBase, colorPickerVariants } from "../src/color-picker";

describe("ColorPicker", () => {
  it("renders the label and a hex input", () => {
    const { getByText, container } = render(ColorPicker, { label: "Color", presets: ["#ff0000"] });
    expect(getByText("Color")).toBeInTheDocument();
    expect(container.querySelector('[data-part="channel-input"]')).toBeInTheDocument();
  });

  it("exposes base parts and variants", () => {
    expect(ColorPickerBase).toHaveProperty("Root");
    expect(ColorPickerBase).toHaveProperty("Content");
    expect(typeof colorPickerVariants).toBe("function");
  });
});
