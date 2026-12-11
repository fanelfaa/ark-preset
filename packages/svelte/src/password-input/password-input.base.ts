import PasswordInputRoot from "./password-input-root.base.svelte";
import PasswordInputRootProvider from "./password-input-root-provider.base.svelte";
import PasswordInputLabel from "./password-input-label.base.svelte";
import PasswordInputControl from "./password-input-control.base.svelte";
import PasswordInputField from "./password-input-field.base.svelte";
import PasswordInputVisibilityTrigger from "./password-input-visibility-trigger.base.svelte";
import PasswordInputIndicator from "./password-input-indicator.base.svelte";

export const PasswordInputBase = {
  Root: PasswordInputRoot,
  RootProvider: PasswordInputRootProvider,
  Label: PasswordInputLabel,
  Control: PasswordInputControl,
  Field: PasswordInputField,
  VisibilityTrigger: PasswordInputVisibilityTrigger,
  Indicator: PasswordInputIndicator,
};
