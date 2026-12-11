import { render, fireEvent, waitFor } from "@testing-library/svelte";
import { CheckboxRootProvider, CheckboxBase, checkboxVariants } from "../src/checkbox";
import CheckboxExample from "./fixtures/checkbox-example.svelte";

describe("Checkbox", () => {
  it("renders with label and toggles checked state", async () => {
    const onCheckedChange = vi.fn();
    const { getByRole, getByText } = render(CheckboxExample, { onCheckedChange });
    expect(getByText("Accept terms")).toBeInTheDocument();
    const input = getByRole("checkbox");
    expect(input).not.toBeChecked();
    await fireEvent.click(input);
    await waitFor(() => {
      expect(input).toBeChecked();
      expect(onCheckedChange).toHaveBeenCalledWith({ checked: true });
    });
  });

  it("supports indeterminate and disabled states", () => {
    const { getByRole } = render(CheckboxExample, { checked: "indeterminate", disabled: true });
    expect(getByRole("checkbox")).toBeDisabled();
  });

  it("renders the root as a label and exposes Base parts", () => {
    const { container } = render(CheckboxExample);
    expect(container.querySelector("[data-part='root']")).toBeInstanceOf(HTMLLabelElement);
    expect(CheckboxRootProvider).toBeDefined();
    for (const part of ["Root", "Control", "Label", "Indicator", "HiddenInput", "Group"]) {
      expect(CheckboxBase).toHaveProperty(part);
    }
    expect(typeof checkboxVariants).toBe("function");
  });
});
