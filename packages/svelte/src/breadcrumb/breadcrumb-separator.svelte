<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { breadcrumbVariants } from "@ark-preset/core";

  type Props = HTMLProps<"li"> & PolymorphicProps<"li">;

  let { class: className, children, ...rest }: Props = $props();

  const styles = breadcrumbVariants();
</script>

<Ark as="li" class={styles.separator({ class: className as ClassValue })} {...rest}>
  {#if children}
    {@render children()}
  {:else}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  {/if}
</Ark>
