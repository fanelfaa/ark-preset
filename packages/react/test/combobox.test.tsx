import { render } from "@testing-library/react";
import { createListCollection } from "@ark-ui/react";
import {
  Combobox,
  ComboboxLabel,
  ComboboxInputTrigger,
  ComboboxContent,
  ComboboxItem,
  ComboboxRootProvider,
  ComboboxBase,
  comboboxVariants,
} from "../src/combobox";

const collection = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
  ],
});

describe("Combobox", () => {
  it("renders label and input with placeholder", () => {
    const { getByText, getByPlaceholderText } = render(
      <Combobox collection={collection}>
        <ComboboxLabel>Framework</ComboboxLabel>
        <ComboboxInputTrigger placeholder="Search..." />
        <ComboboxContent>
          {collection.items.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxContent>
      </Combobox>,
    );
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
    const { container } = render(
      <Combobox collection={collection}>
        <ComboboxInputTrigger />
      </Combobox>,
    );
    expect(clearTrigger(container)).toBeNull();
  });

  it("shows the clear button when clearable", () => {
    const { container } = render(
      <Combobox collection={collection}>
        <ComboboxInputTrigger clearable />
      </Combobox>,
    );
    expect(clearTrigger(container)).not.toBeNull();
  });
});
