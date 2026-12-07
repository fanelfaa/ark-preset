import { render } from "@testing-library/vue";
import { h } from "vue";
import { ScrollArea, ScrollAreaBase, scrollAreaVariants } from "../src/scroll-area";

const scrollbar = (c: HTMLElement, o: string) =>
  c.querySelector(`[data-part="scrollbar"][data-orientation="${o}"]`);

describe("ScrollArea", () => {
  it("renders children with vertical scrollbar by default", () => {
    const { getByText, container } = render(ScrollArea, {
      attrs: { class: "h-40" },
      slots: { default: () => h("div", "Scroll content") },
    });
    expect(getByText("Scroll content")).toBeInTheDocument();
    expect(scrollbar(container, "vertical")).toBeInTheDocument();
    expect(scrollbar(container, "horizontal")).not.toBeInTheDocument();
  });

  it("renders both scrollbars when orientation='both'", () => {
    const { container } = render(ScrollArea, {
      props: { orientation: "both" },
      slots: { default: () => h("div", "Wide & tall") },
    });
    expect(scrollbar(container, "vertical")).toBeInTheDocument();
    expect(scrollbar(container, "horizontal")).toBeInTheDocument();
  });

  it("exports ScrollAreaBase parts and scrollAreaVariants", () => {
    for (const part of ["Root", "Viewport", "Content", "Scrollbar", "Thumb", "Corner"]) {
      expect(ScrollAreaBase).toHaveProperty(part);
    }
    expect(typeof scrollAreaVariants).toBe("function");
  });
});
