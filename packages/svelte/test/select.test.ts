import { render, fireEvent, waitFor } from "@testing-library/svelte";
import { SelectBase, selectVariants } from "../src/select";
import Example from "./fixtures/select-example.svelte";

describe("Select", () => {
  it("renders label, trigger placeholder, and selects an option", async () => {
    const onValueChange = vi.fn();
    const { getByText, getByRole } = render(Example, { onValueChange });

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

  it("renders searchable input and calls onSearch", async () => {
    const onSearch = vi.fn();
    const { getByRole, getByPlaceholderText } = render(Example, { searchable: true, onSearch });

    await fireEvent.click(getByRole("combobox"));
    const input = await waitFor(() => getByPlaceholderText("Search..."));
    await fireEvent.input(input, { target: { value: "ban" } });
    expect(onSearch).toHaveBeenCalledWith("ban");
  });

  it("does not render the clear button unless clearable", () => {
    const { container, unmount } = render(Example);
    expect(container.querySelector("[data-part='clear-trigger']")).toBeNull();
    unmount();

    const { container: c2 } = render(Example, { clearable: true });
    expect(c2.querySelector("[data-part='clear-trigger']")).not.toBeNull();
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
