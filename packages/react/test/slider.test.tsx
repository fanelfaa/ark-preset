import { render } from "@testing-library/react";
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
    const { getByText, container } = render(
      <Slider defaultValue={[50]} className="my-slider">
        <SliderLabel>Volume</SliderLabel>
        <SliderValueText />
        <SliderControl>
          <SliderThumb index={0} />
        </SliderControl>
      </Slider>,
    );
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
