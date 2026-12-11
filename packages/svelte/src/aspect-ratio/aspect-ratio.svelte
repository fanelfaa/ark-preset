<script lang="ts">
  import type { ClassValue } from "tailwind-variants";
  import { Ark } from "@ark-ui/svelte/factory";
  import type { HTMLProps, PolymorphicProps } from "@ark-ui/svelte";
  import { aspectRatioVariants } from "@ark-preset/core";

  interface Props extends HTMLProps<"div">, PolymorphicProps<"div"> {
    ratio?: number;
  }

  let { ratio = 16 / 9, class: className, style, children, ...rest }: Props = $props();
</script>

<Ark
  as="div"
  class={aspectRatioVariants({ class: className as ClassValue })}
  style="padding-bottom: {100 / ratio}%;{style ? ` ${style}` : ''}"
  {...rest}
>
  <Ark as="div" class="absolute inset-0" style="position: absolute; inset: 0">
    {@render children?.()}
  </Ark>
</Ark>
