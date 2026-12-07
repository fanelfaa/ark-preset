import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Slider,
  SliderLabel,
  SliderValueText,
  SliderControl,
  SliderThumb,
  SliderBase,
  sliderVariants,
} from "../src/slider";

describe("Slider", () => {
  it("renders label, control with track/range, and a thumb with the default value", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Slider, { defaultValue: [50], class: "my-slider" }, () => [
          h(SliderLabel, null, () => "Volume"),
          h(SliderValueText),
          h(SliderControl, null, () => [h(SliderThumb, { index: 0 })]),
        ]),
    });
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
