import { render } from "@testing-library/svelte";
import { SliderBase, sliderVariants } from "../src/slider";
import Example from "./fixtures/slider-example.svelte";

describe("Slider", () => {
  it("renders label, control with track/range, and a thumb with the default value", () => {
    const { getByText, container } = render(Example);
    expect(getByText("Volume")).toBeInTheDocument();
    expect(container.querySelector('[data-part="root"]')).toHaveClass("my-slider");
    expect(container.querySelector('[data-part="track"]')).toBeInTheDocument();
    expect(container.querySelector('[data-part="range"]')).toBeInTheDocument();
    expect(container.querySelector('[data-part="thumb"]')).toHaveAttribute("aria-valuenow", "50");
  });

  it("exposes base parts and variants", () => {
    expect(SliderBase).toHaveProperty("Root");
    expect(SliderBase).toHaveProperty("Thumb");
    expect(typeof sliderVariants).toBe("function");
  });
});
