import { render } from "@testing-library/react";
import { ScrollArea, ScrollAreaBase, scrollAreaVariants } from "../src/scroll-area";

describe("ScrollArea", () => {
  it("renders children with vertical scrollbar by default", () => {
    const { getByText, container } = render(
      <ScrollArea className="h-40">
        <div>Scroll content</div>
      </ScrollArea>,
    );
    expect(getByText("Scroll content")).toBeInTheDocument();
    expect(
      container.querySelector('[data-part="scrollbar"][data-orientation="vertical"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-part="scrollbar"][data-orientation="horizontal"]'),
    ).not.toBeInTheDocument();
  });

  it("renders both scrollbars when orientation='both'", () => {
    const { container } = render(
      <ScrollArea orientation="both">
        <div>Wide & tall</div>
      </ScrollArea>,
    );
    expect(
      container.querySelector('[data-part="scrollbar"][data-orientation="vertical"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('[data-part="scrollbar"][data-orientation="horizontal"]'),
    ).toBeInTheDocument();
  });

  it("exports ScrollAreaBase parts and scrollAreaVariants", () => {
    expect(ScrollAreaBase).toHaveProperty("Root");
    expect(ScrollAreaBase).toHaveProperty("Viewport");
    expect(ScrollAreaBase).toHaveProperty("Content");
    expect(ScrollAreaBase).toHaveProperty("Scrollbar");
    expect(ScrollAreaBase).toHaveProperty("Thumb");
    expect(ScrollAreaBase).toHaveProperty("Corner");
    expect(typeof scrollAreaVariants).toBe("function");
  });
});
