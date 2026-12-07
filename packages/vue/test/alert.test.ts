import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import { Alert, AlertTitle, AlertDescription, alertVariants } from "../src/alert";

describe("Alert", () => {
  it("renders title and description with alert role", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Alert, { class: "my-alert" }, () => [
          h(AlertTitle, null, () => "Heads up"),
          h(AlertDescription, null, () => "Details"),
        ]),
    });
    const { getByRole, getByText } = render(Example);
    expect(getByRole("alert")).toHaveClass("my-alert");
    expect(getByText("Heads up")).toBeInTheDocument();
    expect(getByText("Details")).toBeInTheDocument();
  });

  it("applies the destructive variant classes", () => {
    const { getByRole } = render(Alert, {
      props: { variant: "destructive" },
      slots: { default: "x" },
    });
    expect(getByRole("alert").className).toContain(
      alertVariants({ variant: "destructive" }).root(),
    );
  });
});
