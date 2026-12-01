"use client";

import type { ComponentProps, ComponentType } from "react";
import { ark } from "@ark-ui/react/factory";
import { typographyVariants, type TypographyVariants } from "@ark-preset/core";

const styles = typographyVariants();

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingProps = ComponentProps<typeof ark.h1> & { level?: HeadingLevel };

const headingTags = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const satisfies Record<HeadingLevel, "h1" | "h2" | "h3" | "h4" | "h5" | "h6">;

function Heading({ className, level = 1, ...props }: HeadingProps) {
  const slot = headingTags[level];
  const Tag = ark[slot] as ComponentType<ComponentProps<typeof ark.h1>>;
  return <Tag className={styles[slot]({ className })} {...props} />;
}

type TypographySlot = "p" | "lead" | "large" | "small" | "muted" | "code" | "blockquote" | "list";

function createTypographyPart<E extends "p" | "div" | "small" | "code" | "blockquote" | "ul">(
  tag: E,
  slot: TypographySlot,
) {
  const Tag = ark[tag] as ComponentType<{ className?: string }>;
  return function TypographyPart({ className, ...props }: ComponentProps<(typeof ark)[E]>) {
    return <Tag className={styles[slot]({ className })} {...props} />;
  };
}

const Paragraph = createTypographyPart("p", "p");
const TextLead = createTypographyPart("p", "lead");
const TextLarge = createTypographyPart("div", "large");
const TextSmall = createTypographyPart("small", "small");
const TextMuted = createTypographyPart("p", "muted");
const TextInlineCode = createTypographyPart("code", "code");
const TextBlockquote = createTypographyPart("blockquote", "blockquote");
const TextList = createTypographyPart("ul", "list");

export {
  Heading,
  Paragraph,
  TextLead,
  TextLarge,
  TextSmall,
  TextMuted,
  TextInlineCode,
  TextBlockquote,
  TextList,
  typographyVariants,
  type TypographyVariants,
};
