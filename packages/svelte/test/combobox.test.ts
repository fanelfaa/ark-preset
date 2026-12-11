import { render } from "@testing-library/svelte";
import { ComboboxRootProvider, ComboboxBase, comboboxVariants } from "../src/combobox";
import ComboboxExample from "./fixtures/combobox-example.svelte";

describe("Combobox", () => {
  it("renders label and input with placeholder", () => {
    const { getByText, getByPlaceholderText } = render(ComboboxExample, {
      placeholder: "Search...",
    });
    expect(getByText("Framework")).toBeInTheDocument();
    expect(getByPlaceholderText("Search...")).toBeInTheDocument();
  });

  it("exposes provider, base parts and variants", () => {
    expect(ComboboxRootProvider).toBeDefined();
    expect(ComboboxBase).toHaveProperty("Root");
    expect(typeof comboboxVariants).toBe("function");
  });
});

const clearTrigger = (c: HTMLElement) => c.querySelector('[data-part="clear-trigger"]');

describe("Combobox clearable", () => {
  it("hides the clear button by default", () => {
    const { container } = render(ComboboxExample);
    expect(clearTrigger(container)).toBeNull();
  });

  it("shows the clear button when clearable", () => {
    const { container } = render(ComboboxExample, { clearable: true });
    expect(clearTrigger(container)).not.toBeNull();
  });
});
