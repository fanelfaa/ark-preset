import { render } from "@testing-library/svelte";
import { ListboxBase, ListboxRootProvider, listboxVariants } from "../src/listbox";
import Example from "./fixtures/listbox-example.svelte";

describe("Listbox", () => {
  it("renders options", () => {
    const { getByText, getAllByRole } = render(Example);
    expect(getByText("React")).toBeInTheDocument();
    expect(getAllByRole("option")).toHaveLength(2);
  });

  it("marks defaultValue as selected", () => {
    const { getAllByRole } = render(Example, { defaultValue: ["vue"] });
    expect(getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
  });

  it("exposes provider, base parts and variants", () => {
    expect(ListboxRootProvider).toBeDefined();
    expect(ListboxBase).toHaveProperty("Root");
    expect(typeof listboxVariants).toBe("function");
  });
});
