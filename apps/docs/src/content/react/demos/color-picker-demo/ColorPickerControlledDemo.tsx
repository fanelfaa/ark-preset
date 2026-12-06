/** @jsxImportSource react */
import { useState } from "react";
import { ColorPicker } from "@ark-preset/react";
import { parseColor } from "@ark-ui/react/color-picker";

export default function ColorPickerControlledDemo() {
  const [color, setColor] = useState(parseColor("#eb5e41"));

  return (
    <div>
      <ColorPicker
        label="Color"
        value={color}
        onValueChange={(e) => setColor(e.value)}
        presets={["#ff0000", "#00ff00", "#0000ff"]}
      />
      <p className="text-sm text-muted-foreground mt-3">
        Current color: <span className="font-mono text-foreground">{color.toString()}</span>
      </p>
    </div>
  );
}
