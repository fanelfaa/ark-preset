<script lang="ts">
  import {
    Heading,
    Paragraph,
    TextLead,
    TextLarge,
    TextSmall,
    TextMuted,
    TextInlineCode,
    TextBlockquote,
    TextList,
  } from "../../src/typography";

  let { mode }: { mode: "headings" | "body" } = $props();
</script>

{#if mode === "headings"}
  <Heading class="my-h1">Default</Heading>
  {#each [1, 2, 3, 4, 5, 6] as const as level}
    <Heading {level}>H{level}</Heading>
  {/each}
{:else}
  <Paragraph>Paragraph</Paragraph>
  <TextLead>Lead</TextLead>
  <TextLarge>Large</TextLarge>
  <TextSmall>Small</TextSmall>
  <TextMuted>Muted</TextMuted>
  <TextInlineCode>Code</TextInlineCode>
  <TextBlockquote>Quote</TextBlockquote>
  <TextList><li>Item</li></TextList>
{/if}
