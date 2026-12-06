import { render } from "@testing-library/react";
import { Alert, AlertTitle, AlertDescription, alertVariants } from "../src/alert";

describe("Alert", () => {
  it("renders title and description with alert role", () => {
    const { getByRole, getByText } = render(
      <Alert className="my-alert">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Details</AlertDescription>
      </Alert>,
    );
    expect(getByRole("alert")).toHaveClass("my-alert");
    expect(getByText("Heads up")).toBeInTheDocument();
    expect(getByText("Details")).toBeInTheDocument();
  });

  it("applies the destructive variant classes", () => {
    const { getByRole } = render(<Alert variant="destructive">x</Alert>);
    expect(getByRole("alert").className).toContain(
      alertVariants({ variant: "destructive" }).root(),
    );
  });
});
