import { render } from "@testing-library/react";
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
    const { getByText, getByRole, container } = render(
      <Carousel slideCount={2}>
        <CarouselControl>
          <CarouselPrevTrigger>Prev</CarouselPrevTrigger>
          <CarouselItemGroup>
            <CarouselItem index={0}>Slide 1</CarouselItem>
            <CarouselItem index={1}>Slide 2</CarouselItem>
          </CarouselItemGroup>
          <CarouselNextTrigger>Next</CarouselNextTrigger>
        </CarouselControl>
        <CarouselIndicatorGroup>
          <CarouselIndicator index={0} />
          <CarouselIndicator index={1} />
        </CarouselIndicatorGroup>
      </Carousel>,
    );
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
