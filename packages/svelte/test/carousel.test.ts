import { render } from "@testing-library/svelte";
import { CarouselBase } from "../src/carousel";
import CarouselExample from "./fixtures/carousel-example.svelte";

describe("Carousel", () => {
  it("renders slides, triggers and indicators", () => {
    const { getByText, getByRole, container } = render(CarouselExample);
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
