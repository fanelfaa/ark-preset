import { h } from "vue";
import { render, fireEvent, waitFor } from "@testing-library/vue";
import {
  Checkbox,
  CheckboxLabel,
  CheckboxRootProvider,
  CheckboxBase,
  checkboxVariants,
} from "../src/checkbox";

const label = (text: string) => ({ default: () => h(CheckboxLabel, null, () => text) });

describe("Checkbox", () => {
  it("renders with label and toggles checked state", async () => {
    const onCheckedChange = vi.fn();
    const { getByRole, getByText } = render(Checkbox, {
      attrs: { onCheckedChange },
      slots: label("Accept terms"),
    });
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
    const { getByRole } = render(Checkbox, {
      attrs: { checked: "indeterminate", disabled: true },
      slots: label("Select all"),
    });
    expect(getByRole("checkbox")).toBeDisabled();
  });

  it("renders the root as a label and exposes Base parts", () => {
    const { container } = render(Checkbox, { slots: label("Ref Check") });
    expect(container.querySelector("[data-part='root']")).toBeInstanceOf(HTMLLabelElement);
    expect(CheckboxRootProvider).toBeDefined();
    for (const part of ["Root", "Control", "Label", "Indicator", "HiddenInput", "Group"]) {
      expect(CheckboxBase).toHaveProperty(part);
    }
    expect(typeof checkboxVariants).toBe("function");
  });
});
