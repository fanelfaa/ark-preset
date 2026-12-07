import { defineComponent, h } from "vue";
import { createListCollection } from "@ark-ui/vue/combobox";
import { render } from "@testing-library/vue";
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
    const Example = defineComponent({
      setup: () => () =>
        h(Combobox, { collection }, () => [
          h(ComboboxLabel, null, () => "Framework"),
          h(ComboboxInputTrigger, { placeholder: "Search..." }),
          h(ComboboxContent, null, () =>
            collection.items.map((item) =>
              h(ComboboxItem, { key: item.value, item }, () => item.label),
            ),
          ),
        ]),
    });
    const { getByText, getByPlaceholderText } = render(Example);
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

function makeClearable(triggerProps: Record<string, unknown> = {}) {
  return defineComponent({
    setup: () => () => h(Combobox, { collection }, () => h(ComboboxInputTrigger, triggerProps)),
  });
}

describe("Combobox clearable", () => {
  it("hides the clear button by default", () => {
    const { container } = render(makeClearable());
    expect(clearTrigger(container)).toBeNull();
  });

  it("shows the clear button when clearable", () => {
    const { container } = render(makeClearable({ clearable: true }));
    expect(clearTrigger(container)).not.toBeNull();
  });
});
