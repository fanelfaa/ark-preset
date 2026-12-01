import { render, fireEvent, waitFor } from "@testing-library/react";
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

describe("Dialog", () => {
  it("opens on trigger click and closes on close trigger click", async () => {
    const { getByRole, queryByRole, getByText } = render(
      <Dialog>
        <DialogTrigger>Open Dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>Make changes here.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogCloseTrigger>Done</DialogCloseTrigger>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    expect(queryByRole("dialog")).not.toBeInTheDocument();
    fireEvent.click(getByRole("button", { name: "Open Dialog" }));

    await waitFor(() => {
      expect(getByRole("dialog")).toBeInTheDocument();
      expect(getByText("Edit Profile")).toBeVisible();
    });

    fireEvent.click(getByRole("button", { name: "Done" }));
    await waitFor(() => {
      expect(queryByRole("dialog")).not.toBeInTheDocument();
      expect(getByText("Edit Profile")).not.toBeVisible();
    });
  });

  it("exports DialogBase parts and dialogVariants", () => {
    expect(DialogBase).toHaveProperty("Root");
    expect(DialogBase).toHaveProperty("Trigger");
    expect(DialogBase).toHaveProperty("Backdrop");
    expect(DialogBase).toHaveProperty("Positioner");
    expect(DialogBase).toHaveProperty("Content");
    expect(DialogBase).toHaveProperty("CloseTrigger");
    expect(DialogBase).toHaveProperty("IconCloseTrigger");
    expect(typeof dialogVariants).toBe("function");
  });
});
