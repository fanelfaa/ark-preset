import { render, fireEvent } from "@testing-library/svelte";
import { Input, InputBase, inputVariants } from "../src/input";

describe("Input", () => {
  it("renders label, input, and description", () => {
    const { getByLabelText, getByText } = render(Input, {
      label: "Email",
      description: "We will never share it.",
      placeholder: "you@example.com",
    });
    expect(getByLabelText("Email")).toHaveAttribute("placeholder", "you@example.com");
    expect(getByText("We will never share it.")).toBeInTheDocument();
  });

  it("shows error text and hides description when error is provided", () => {
    const { getByText, queryByText, getByRole } = render(Input, {
      label: "Email",
      description: "Helper",
      error: "Invalid email",
    });
    expect(getByText("Invalid email")).toBeInTheDocument();
    expect(queryByText("Helper")).not.toBeInTheDocument();
    expect(getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
    expect(getByRole("textbox").className).toContain("border-destructive");
  });

  it("applies class to the root, not the input", () => {
    const { getByRole } = render(Input, { class: "my-root" });
    expect(getByRole("textbox")).not.toHaveClass("my-root");
    expect(getByRole("textbox").parentElement).toHaveClass("my-root");
  });

  it("forwards input events", async () => {
    const oninput = vi.fn();
    const { getByRole } = render(Input, { oninput });
    const input = getByRole("textbox");
    await fireEvent.input(input, { target: { value: "hello" } });
    expect(oninput).toHaveBeenCalled();
    expect(input).toHaveValue("hello");
  });

  it("exports InputBase parts and inputVariants", () => {
    for (const part of ["Root", "Label", "Field", "Description", "ErrorText"]) {
      expect(InputBase).toHaveProperty(part);
    }
    expect(typeof inputVariants).toBe("function");
  });
});
