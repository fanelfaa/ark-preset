import { render } from "@testing-library/vue";
import { AspectRatio } from "../src/aspect-ratio";

describe("AspectRatio", () => {
  it("sets padding from ratio and renders children", () => {
    const { getByText, container } = render(AspectRatio, {
      props: { ratio: 2 },
      slots: { default: "<span>content</span>" },
    });
    expect(getByText("content")).toBeInTheDocument();
    expect((container.firstElementChild as HTMLElement).style.paddingBottom).toBe("50%");
  });
});
