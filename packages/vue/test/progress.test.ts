import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Progress,
  ProgressRootProvider,
  ProgressLabel,
  ProgressTrack,
  ProgressValueText,
  ProgressBase,
  progressVariants,
} from "../src/progress";

describe("Progress", () => {
  it("renders determinate progress with label, track, range, and value text", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Progress, { modelValue: 65, class: "my-progress" }, () => [
          h(ProgressLabel, null, () => "Loading"),
          h(ProgressTrack),
          h(ProgressValueText),
        ]),
    });
    const { getByRole, getByText } = render(Example);

    const progressbar = getByRole("progressbar");
    expect(progressbar.closest(".my-progress")).not.toBeNull();
    expect(progressbar).toHaveAttribute("aria-valuenow", "65");
    expect(getByText("Loading")).toBeInTheDocument();
    expect(getByText("65%")).toBeInTheDocument();
    expect(progressbar.querySelector('[data-part="range"]')).toBeInTheDocument();
  });

  it("renders indeterminate progress when value is null", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Progress, { modelValue: null }, () => [
          h(ProgressLabel, null, () => "Loading..."),
          h(ProgressTrack),
        ]),
    });
    const { getByRole } = render(Example);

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
