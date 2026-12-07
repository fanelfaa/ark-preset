import { defineComponent, h } from "vue";
import { render, fireEvent, waitFor } from "@testing-library/vue";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogCloseTrigger,
  DialogBase,
  dialogVariants,
} from "../src/dialog";

const Example = defineComponent({
  setup: () => () =>
    h(Dialog, null, () => [
      h(DialogTrigger, null, () => "Open Dialog"),
      h(DialogContent, null, () => [
        h(DialogHeader, null, () => [
          h(DialogTitle, null, () => "Edit Profile"),
          h(DialogDescription, null, () => "Make changes here."),
        ]),
        h(DialogFooter, null, () => h(DialogCloseTrigger, null, () => "Done")),
      ]),
    ]),
});

describe("Dialog", () => {
  it("opens on trigger click and closes on close trigger click", async () => {
    const { getByRole, queryByRole, getByText } = render(Example);

    expect(queryByRole("dialog")).not.toBeInTheDocument();
    await fireEvent.click(getByRole("button", { name: "Open Dialog" }));

    await waitFor(() => {
      expect(getByRole("dialog")).toBeInTheDocument();
      expect(getByText("Edit Profile")).toBeVisible();
    });

    await fireEvent.click(getByRole("button", { name: "Done" }));
    await waitFor(() => {
      expect(queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("styles the trigger with button variants and merges class", async () => {
    const { getByRole } = render(Example);
    expect(getByRole("button", { name: "Open Dialog" }).className).toContain("bg-primary");
  });

  it("exports DialogBase parts and dialogVariants", () => {
    for (const part of [
      "Root",
      "Trigger",
      "Backdrop",
      "Positioner",
      "Content",
      "CloseTrigger",
      "IconCloseTrigger",
    ]) {
      expect(DialogBase).toHaveProperty(part);
    }
    expect(typeof dialogVariants).toBe("function");
  });
});
