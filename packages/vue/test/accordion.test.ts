import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Accordion,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
  AccordionBase,
  accordionVariants,
} from "../src/accordion";

const item = (value: string, trigger: string, content: string) =>
  h(AccordionItem, { value }, () => [
    h(AccordionItemTrigger, null, () => trigger),
    h(AccordionItemContent, null, () => content),
  ]);

const make = (props: Record<string, unknown>, items: [string, string, string][]) =>
  defineComponent({
    setup: () => () => h(Accordion, props, () => items.map((i) => item(...i))),
  });

describe("Accordion", () => {
  it("renders accordion items", () => {
    const { getByText } = render(make({}, [["item-1", "Section 1", "Content 1"]]));
    expect(getByText("Section 1")).toBeInTheDocument();
  });

  it("supports multiple expansion", () => {
    const { getByText } = render(
      make({ multiple: true }, [
        ["a", "A", "Content A"],
        ["b", "B", "Content B"],
      ]),
    );
    expect(getByText("A")).toBeInTheDocument();
    expect(getByText("B")).toBeInTheDocument();
  });

  it("renders with defaultValue open", () => {
    const { getByText } = render(
      make({ defaultValue: ["item-1"] }, [["item-1", "Trigger", "Open Content"]]),
    );
    expect(getByText("Open Content")).toBeVisible();
  });

  it("renders the indicator icon in the trigger and exports base parts", () => {
    const { container } = render(make({}, [["item-1", "Trigger", "Content"]]));
    expect(container.querySelector("[data-part='item-indicator'] svg")).toBeInTheDocument();
    expect(AccordionBase).toHaveProperty("Root");
    expect(AccordionBase).toHaveProperty("RootProvider");
    expect(typeof accordionVariants).toBe("function");
  });
});
