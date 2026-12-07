import { render } from "@testing-library/vue";
import { Textarea, TextareaBase, textareaVariants } from "../src/textarea";

describe("Textarea", () => {
  it("renders label, textarea and description", () => {
    const { getByText, getByRole } = render(Textarea, {
      props: { label: "Bio", description: "Short intro." },
      attrs: { placeholder: "Enter bio" },
    });
    expect(getByText("Bio")).toBeInTheDocument();
    expect(getByRole("textbox")).toHaveAttribute("placeholder", "Enter bio");
    expect(getByText("Short intro.")).toBeInTheDocument();
  });

  it("shows error instead of description", () => {
    const { getByText, queryByText } = render(Textarea, {
      props: { description: "Hint", error: "Required" },
    });
    expect(getByText("Required")).toBeInTheDocument();
    expect(queryByText("Hint")).toBeNull();
  });

  it("exposes base parts and variants", () => {
    expect(TextareaBase).toHaveProperty("Field");
    expect(typeof textareaVariants).toBe("function");
  });
});
