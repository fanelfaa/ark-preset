import { defineComponent, h } from "vue";
import { createListCollection } from "@ark-ui/vue/listbox";
import { render } from "@testing-library/vue";
import {
  Listbox,
  ListboxItem,
  ListboxBase,
  ListboxRootProvider,
  listboxVariants,
} from "../src/listbox";

const collection = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
  ],
});

function makeExample(rootProps: Record<string, unknown> = {}) {
  return defineComponent({
    setup: () => () =>
      h(Listbox, { collection, ...rootProps }, () =>
        collection.items.map((item) => h(ListboxItem, { key: item.value, item }, () => item.label)),
      ),
  });
}

describe("Listbox", () => {
  it("renders options", () => {
    const { getByText, getAllByRole } = render(makeExample());
    expect(getByText("React")).toBeInTheDocument();
    expect(getAllByRole("option")).toHaveLength(2);
  });

  it("marks defaultValue as selected", () => {
    const { getAllByRole } = render(makeExample({ defaultValue: ["vue"] }));
    expect(getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
  });

  it("exposes provider, base parts and variants", () => {
    expect(ListboxRootProvider).toBeDefined();
    expect(ListboxBase).toHaveProperty("Root");
    expect(typeof listboxVariants).toBe("function");
  });
});
