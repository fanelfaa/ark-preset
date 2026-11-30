/** @jsxImportSource react */
import { Input } from "@ark-preset/react";

export default function InputBasicDemo() {
  return (
    <div className="w-full max-w-sm">
      <Input label="Email" type="email" placeholder="you@example.com" />
    </div>
  );
}
