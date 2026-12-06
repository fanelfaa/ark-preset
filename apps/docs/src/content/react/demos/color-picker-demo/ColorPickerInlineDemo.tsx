/** @jsxImportSource react */
import { ColorPicker } from "@ark-preset/react";
import { parseColor } from "@ark-ui/react/color-picker";

export default function ColorPickerInlineDemo() {
  return (
    <div>
      <ColorPicker
        inline
        label="Inline Color Picker"
        defaultValue={parseColor("#eb5e41")}
        presets={["#ff0000", "#00ff00", "#0000ff"]}
      />
    </div>
  );
}
