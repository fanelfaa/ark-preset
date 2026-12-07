import { defineComponent, h } from "vue";
import { createListCollection } from "@ark-ui/vue/select";
import { render, fireEvent, waitFor } from "@testing-library/vue";
import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectBase,
  selectVariants,
} from "../src/select";

const fruits = createListCollection({
  items: [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
  ],
});

function makeExample(
  rootProps: Record<string, unknown>,
  triggerProps: Record<string, unknown> = {},
) {
  return defineComponent({
    setup: () => () =>
      h(Select, { collection: fruits, ...rootProps }, () => [
        h(SelectLabel, null, () => "Fruit"),
        h(SelectTrigger, { placeholder: "Pick a fruit", ...triggerProps }),
        h(SelectContent, null, () =>
          fruits.items.map((item) => h(SelectItem, { key: item.value, item }, () => item.label)),
        ),
      ]),
  });
}

describe("Select", () => {
  it("renders label, trigger placeholder, and selects an option", async () => {
    const onValueChange = vi.fn();
    const { getByText, getByRole } = render(makeExample({ onValueChange }));

    expect(getByText("Fruit")).toBeInTheDocument();
    const trigger = getByRole("combobox");
    expect(trigger).toHaveTextContent("Pick a fruit");

    await fireEvent.click(trigger);
    await waitFor(() => {
      expect(getByRole("option", { name: "Apple" })).toBeVisible();
    });

    await fireEvent.click(getByRole("option", { name: "Apple" }));
    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalled();
    });
  });

  it("renders searchable input and emits search", async () => {
    const onSearch = vi.fn();
    const { getByRole, getByPlaceholderText } = render(makeExample({ searchable: true, onSearch }));

    await fireEvent.click(getByRole("combobox"));
    const input = await waitFor(() => getByPlaceholderText("Search..."));
    await fireEvent.update(input, "ban");
    expect(onSearch).toHaveBeenCalledWith("ban");
  });

  it("does not render the clear button unless clearable", async () => {
    const { container, rerender, unmount } = render(makeExample({}));
    expect(container.querySelector("[data-part='clear-trigger']")).toBeNull();
    unmount();

    const { container: c2 } = render(makeExample({}, { clearable: true }));
    expect(c2.querySelector("[data-part='clear-trigger']")).not.toBeNull();
    void rerender;
  });

  it("exports SelectBase parts and selectVariants", () => {
    for (const part of [
      "Root",
      "Trigger",
      "ValueText",
      "Content",
      "Item",
      "ClearTrigger",
      "Control",
    ]) {
      expect(SelectBase).toHaveProperty(part);
    }
    expect(typeof selectVariants).toBe("function");
  });
});
