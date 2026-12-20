/** @jsxImportSource react */
import { PinInput, PinInputControl, PinInputInput, PinInputLabel } from "@ark-preset/react";

export default function PinInputDisabledDemo() {
  return (
    <PinInput disabled>
      <PinInputLabel>Code</PinInputLabel>
      <PinInputControl>
        {[0, 1, 2, 3].map((id) => (
          <PinInputInput key={id} index={id} />
        ))}
      </PinInputControl>
    </PinInput>
  );
}
