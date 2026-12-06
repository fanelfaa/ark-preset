/** @jsxImportSource react */
import { usePasswordInput } from "@ark-ui/react/password-input";
import { Button, PasswordInputRootProvider } from "@ark-preset/react";

export default function PasswordInputRootProviderDemo() {
  const passwordInput = usePasswordInput();

  return (
    <div className="space-y-4">
      <Button onClick={() => passwordInput.toggleVisible()}>Toggle</Button>

      <PasswordInputRootProvider value={passwordInput} placeholder="Enter your password" />
    </div>
  );
}
