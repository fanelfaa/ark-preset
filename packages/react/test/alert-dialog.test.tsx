import { fireEvent, render, waitFor } from "@testing-library/react";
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

describe("AlertDialog", () => {
  it("opens on trigger click and closes via cancel", async () => {
    const { getByText, getByRole, queryByRole } = render(
      <AlertDialog>
        <AlertDialogTrigger>Open</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Sure?</AlertDialogTitle>
            <AlertDialogDescription>Cannot undo</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );
    expect(queryByRole("alertdialog")).not.toBeInTheDocument();
    fireEvent.click(getByText("Open"));
    await waitFor(() => expect(getByRole("alertdialog")).toBeInTheDocument());
    expect(getByText("Sure?")).toBeInTheDocument();
    fireEvent.click(getByText("Cancel"));
    await waitFor(() => expect(queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("exposes base parts", () => {
    expect(AlertDialogBase).toHaveProperty("Root");
    expect(AlertDialogBase).toHaveProperty("RootProvider");
  });
});
