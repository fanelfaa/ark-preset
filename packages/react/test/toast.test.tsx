import { act, render, waitFor } from "@testing-library/react";
import { Toaster, createToaster, ToastBase, toastVariants } from "../src/toast";

describe("Toast", () => {
  it("renders created toast title, description, and action", async () => {
    const toaster = createToaster({ placement: "bottom-end" });
    const { getByText } = render(<Toaster toaster={toaster} />);

    act(() => {
      toaster.create({
        title: "Saved",
        description: "Your profile was updated.",
        type: "success",
        action: { label: "Undo", onClick: () => {} },
      });
    });

    await waitFor(() => {
      expect(getByText("Saved")).toBeInTheDocument();
      expect(getByText("Your profile was updated.")).toBeInTheDocument();
      expect(getByText("Undo")).toBeInTheDocument();
    });
  });

  it("exports ToastBase parts and toastVariants", () => {
    expect(ToastBase).toHaveProperty("Root");
    expect(ToastBase).toHaveProperty("Title");
    expect(ToastBase).toHaveProperty("Description");
    expect(ToastBase).toHaveProperty("CloseTrigger");
    expect(ToastBase).toHaveProperty("ActionTrigger");
    expect(typeof toastVariants).toBe("function");
  });
});
