/** @jsxImportSource react */
import { usePinInput } from "@ark-ui/react/pin-input";
import {
  PinInputRootProvider,
  PinInputControl,
  PinInputInput,
  PinInputLabel,
} from "@ark-preset/react";

export default function PinInputRootProviderDemo() {
  const pinInput = usePinInput();

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(pinInput.value)}
      </output>

      <PinInputRootProvider value={pinInput}>
        <PinInputLabel>Code</PinInputLabel>
        <PinInputControl>
          {[0, 1, 2, 3].map((id) => (
            <PinInputInput key={id} index={id} />
          ))}
        </PinInputControl>
      </PinInputRootProvider>
    </div>
  );
}
