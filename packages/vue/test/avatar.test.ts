import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import { Avatar, AvatarFallback, AvatarImage, AvatarBase } from "../src/avatar";

describe("Avatar", () => {
  it("shows fallback when the image has not loaded", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Avatar, { class: "my-avatar" }, () => [
          h(AvatarFallback, null, () => "JD"),
          h(AvatarImage, { src: "https://example.com/a.png", alt: "John" }),
        ]),
    });
    const { getByText } = render(Example);
    expect(getByText("JD")).toBeInTheDocument();
  });

  it("exposes base parts", () => {
    expect(AvatarBase).toHaveProperty("Root");
    expect(AvatarBase).toHaveProperty("Fallback");
    expect(AvatarBase).toHaveProperty("Image");
  });
});
