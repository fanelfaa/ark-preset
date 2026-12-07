import { defineComponent, h } from "vue";
import { render, fireEvent, waitFor } from "@testing-library/vue";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogBase,
} from "../src/alert-dialog";

const Example = defineComponent({
  setup: () => () =>
    h(AlertDialog, null, () => [
      h(AlertDialogTrigger, null, () => "Open"),
      h(AlertDialogContent, null, () => [
        h(AlertDialogHeader, null, () => [
          h(AlertDialogTitle, null, () => "Sure?"),
          h(AlertDialogDescription, null, () => "Cannot undo"),
        ]),
        h(AlertDialogFooter, null, () => [
          h(AlertDialogCancel, null, () => "Cancel"),
          h(AlertDialogAction, null, () => "Confirm"),
        ]),
      ]),
    ]),
});

describe("AlertDialog", () => {
  it("opens on trigger click and closes via cancel", async () => {
    const { getByText, getByRole, queryByRole } = render(Example);
    expect(queryByRole("alertdialog")).not.toBeInTheDocument();
    await fireEvent.click(getByText("Open"));
    await waitFor(() => expect(getByRole("alertdialog")).toBeInTheDocument());
    expect(getByText("Sure?")).toBeInTheDocument();
    await fireEvent.click(getByText("Cancel"));
    await waitFor(() => expect(queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("exposes base parts", () => {
    expect(AlertDialogBase).toHaveProperty("Root");
    expect(AlertDialogBase).toHaveProperty("RootProvider");
  });
});
