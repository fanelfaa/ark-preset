<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { breadcrumbVariants } from "@ark-preset/core";

  type Props = HTMLProps<"span"> & PolymorphicProps<"span">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = breadcrumbVariants();
</script>

<Ark as="span" class={styles.ellipsis({ class: className as ClassValue })} {...rest}>
  {#if children}
    {@render children()}
  {:else}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  {/if}
</Ark>
