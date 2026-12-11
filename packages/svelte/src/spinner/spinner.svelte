<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { spinnerVariants, type SpinnerVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"span">, PolymorphicProps<"span"> {
    size?: SpinnerVariants["size"];
  }

  let { size, class: className, ...rest }: Props = $props();
</script>

<Ark
  as="span"
  role="status"
  aria-label="Loading"
  class={spinnerVariants({ size, class: className as ClassValue })}
  {...rest}
>
  <svg class="block size-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
    <path
      class="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
</Ark>
