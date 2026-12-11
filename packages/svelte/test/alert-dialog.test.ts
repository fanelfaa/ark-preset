import { render, fireEvent, waitFor } from "@testing-library/svelte";
import { AlertDialogBase } from "../src/alert-dialog";
import AlertDialogExample from "./fixtures/alert-dialog-example.svelte";

describe("AlertDialog", () => {
  it("opens on trigger click and closes via cancel", async () => {
    const { getByText, getByRole, queryByRole } = render(AlertDialogExample);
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
