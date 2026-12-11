import { render } from "@testing-library/svelte";
import { ProgressRootProvider, ProgressBase, progressVariants } from "../src/progress";
import ProgressExample from "./fixtures/progress-example.svelte";

describe("Progress", () => {
  it("renders determinate progress with label, track, range, and value text", () => {
    const { getByRole, getByText } = render(ProgressExample, { value: 65, class: "my-progress" });

    const progressbar = getByRole("progressbar");
    expect(progressbar.closest(".my-progress")).not.toBeNull();
    expect(progressbar).toHaveAttribute("aria-valuenow", "65");
    expect(getByText("Loading")).toBeInTheDocument();
    expect(getByText("65%")).toBeInTheDocument();
    expect(progressbar.querySelector('[data-part="range"]')).toBeInTheDocument();
  });

  it("renders indeterminate progress when value is null", () => {
    const { getByRole } = render(ProgressExample, { value: null, label: "Loading..." });

    const progressbar = getByRole("progressbar");
    expect(progressbar.querySelector("[data-state=indeterminate]")).toBeInTheDocument();
  });

  it("exposes ProgressRootProvider, ProgressBase parts, and progressVariants", () => {
    expect(ProgressRootProvider).toBeDefined();
    for (const part of [
      "Root",
      "RootProvider",
      "Label",
      "Track",
      "Range",
      "ValueText",
      "View",
      "Circle",
      "CircleRange",
      "CircleTrack",
    ]) {
      expect(ProgressBase).toHaveProperty(part);
    }
    expect(typeof progressVariants).toBe("function");
  });
});
