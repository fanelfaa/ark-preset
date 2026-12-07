import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Carousel,
  CarouselControl,
  CarouselItemGroup,
  CarouselItem,
  CarouselPrevTrigger,
  CarouselNextTrigger,
  CarouselIndicatorGroup,
  CarouselIndicator,
  CarouselBase,
} from "../src/carousel";

describe("Carousel", () => {
  it("renders slides, triggers and indicators", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Carousel, { slideCount: 2 }, () => [
          h(CarouselControl, null, () => [
            h(CarouselPrevTrigger, null, () => "Prev"),
            h(CarouselItemGroup, null, () => [
              h(CarouselItem, { index: 0 }, () => "Slide 1"),
              h(CarouselItem, { index: 1 }, () => "Slide 2"),
            ]),
            h(CarouselNextTrigger, null, () => "Next"),
          ]),
          h(CarouselIndicatorGroup, null, () => [
            h(CarouselIndicator, { index: 0 }),
            h(CarouselIndicator, { index: 1 }),
          ]),
        ]),
    });
    const { getByText, getByRole, container } = render(Example);
    expect(getByText("Slide 1")).toBeInTheDocument();
    expect(getByRole("button", { name: "Previous slide" })).toBeInTheDocument();
    expect(getByRole("button", { name: "Next slide" })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-part="indicator"]')).toHaveLength(2);
  });

  it("exposes base parts", () => {
    expect(CarouselBase).toHaveProperty("Root");
    expect(CarouselBase).toHaveProperty("Item");
  });
});
