import { render } from "@testing-library/svelte";
import { Accordion, AccordionBase, accordionVariants } from "../src/accordion";
import AccordionExample from "./fixtures/accordion-example.svelte";

describe("Accordion", () => {
  it("renders accordion items", () => {
    const { getByText } = render(AccordionExample);
    expect(getByText("Section 1")).toBeInTheDocument();
  });

  it("renders with defaultValue open", () => {
    const { getByText } = render(AccordionExample, { defaultValue: ["item-1"] });
    expect(getByText("Content 1")).toBeVisible();
  });

  it("renders the indicator icon in the trigger and exports base parts", () => {
    const { container } = render(AccordionExample);
    expect(container.querySelector("[data-part='item-indicator'] svg")).toBeInTheDocument();
    expect(Accordion).toBe(AccordionBase.Root);
    expect(AccordionBase).toHaveProperty("RootProvider");
    expect(typeof accordionVariants).toBe("function");
  });
});
