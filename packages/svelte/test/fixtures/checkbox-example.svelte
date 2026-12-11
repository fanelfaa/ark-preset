<script lang="ts">
  import type { CheckboxRootProps } from "@ark-ui/svelte/checkbox";
  import { Checkbox, CheckboxLabel } from "../../src/checkbox";

  let props: CheckboxRootProps = $props();
</script>

<Checkbox {...props}>
  <CheckboxLabel>Accept terms</CheckboxLabel>
</Checkbox>
