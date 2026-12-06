/** @jsxImportSource react */
import { PinInput, PinInputControl, PinInputInput, PinInputLabel } from "@ark-preset/react";

export default function PinInputMaskedDemo() {
  return (
    <PinInput placeholder="•" mask>
      <PinInputLabel>PIN</PinInputLabel>
      <PinInputControl>
        {[0, 1, 2, 3].map((id) => (
          <PinInputInput key={id} index={id} />
        ))}
      </PinInputControl>
    </PinInput>
  );
}
