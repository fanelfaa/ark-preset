import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
} from "../src/card";

describe("Card", () => {
  it("renders full card composition with slot classes", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Card, { "data-testid": "card", class: "my-card" }, () => [
          h(CardHeader, null, () => [
            h(CardTitle, null, () => "Title"),
            h(CardDescription, null, () => "Desc"),
          ]),
          h(CardContent, null, () => "Body"),
          h(CardFooter, null, () => "Footer"),
        ]),
    });
    const { getByText, getByTestId } = render(Example);
    const root = getByTestId("card");
    expect(root).toHaveClass("my-card");
    expect(root.className).toContain("rounded-xl");
    expect(getByText("Title").tagName).toBe("H3");
    expect(getByText("Desc").tagName).toBe("P");
    expect(getByText("Body")).toBeInTheDocument();
    expect(getByText("Footer")).toBeInTheDocument();
  });

  it("exports cardVariants", () => {
    expect(typeof cardVariants).toBe("function");
  });
});
