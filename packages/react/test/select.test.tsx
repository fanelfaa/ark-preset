import { createListCollection } from "@ark-ui/react/select";
import { render, fireEvent, waitFor } from "@testing-library/react";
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

describe("Select", () => {
  it("renders label, trigger placeholder, and selects an option", async () => {
    const onValueChange = vi.fn();
    const { getByText, getByRole } = render(
      <Select collection={fruits} onValueChange={onValueChange}>
        <SelectLabel>Fruit</SelectLabel>
        <SelectTrigger placeholder="Pick a fruit" />
        <SelectContent>
          {fruits.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>,
    );

    expect(getByText("Fruit")).toBeInTheDocument();
    const trigger = getByRole("combobox");
    expect(trigger).toHaveTextContent("Pick a fruit");

    fireEvent.click(trigger);
    await waitFor(() => {
      expect(getByRole("option", { name: "Apple" })).toBeVisible();
    });

    fireEvent.click(getByRole("option", { name: "Apple" }));
    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalled();
    });
  });

  it("renders searchable input and invokes onSearch", async () => {
    const onSearch = vi.fn();
    const { getByRole, getByPlaceholderText } = render(
      <Select collection={fruits} searchable onSearch={onSearch}>
        <SelectTrigger placeholder="Pick" />
        <SelectContent>
          {fruits.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>,
    );

    fireEvent.click(getByRole("combobox"));
    const searchInput = await waitFor(() => getByPlaceholderText("Search..."));
    fireEvent.change(searchInput, { target: { value: "ban" } });
    expect(onSearch).toHaveBeenCalledWith("ban");
  });

  it("exports SelectBase parts and selectVariants", () => {
    expect(SelectBase).toHaveProperty("Root");
    expect(SelectBase).toHaveProperty("Trigger");
    expect(SelectBase).toHaveProperty("Content");
    expect(SelectBase).toHaveProperty("Item");
    expect(typeof selectVariants).toBe("function");
  });
});

const clearTrigger = (c: HTMLElement) => c.querySelector('[data-part="clear-trigger"]');

describe("Select clearable", () => {
  it("hides the clear button by default", () => {
    const { container } = render(
      <Select collection={fruits}>
        <SelectTrigger />
      </Select>,
    );
    expect(clearTrigger(container)).toBeNull();
  });

  it("shows the clear button when clearable", () => {
    const { container } = render(
      <Select collection={fruits}>
        <SelectTrigger clearable />
      </Select>,
    );
    expect(clearTrigger(container)).not.toBeNull();
  });
});
