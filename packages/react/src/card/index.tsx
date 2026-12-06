"use client";

import type { ComponentProps, ComponentType } from "react";
import { ark } from "@ark-ui/react/factory";
import { cardVariants, type CardVariants } from "@ark-preset/core";

const styles = cardVariants();

type CardSlot = "root" | "header" | "title" | "description" | "content" | "footer";

function createCardPart<E extends "div" | "h3" | "p">(tag: E, slot: CardSlot) {
  const Tag = ark[tag] as ComponentType<{ className?: string }>;
  return function CardPart({ className, ...props }: ComponentProps<(typeof ark)[E]>) {
    return <Tag className={styles[slot]({ className })} {...props} />;
  };
}

const Card = createCardPart("div", "root");
const CardHeader = createCardPart("div", "header");
const CardTitle = createCardPart("h3", "title");
const CardDescription = createCardPart("p", "description");
const CardContent = createCardPart("div", "content");
const CardFooter = createCardPart("div", "footer");

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
  type CardVariants,
};
