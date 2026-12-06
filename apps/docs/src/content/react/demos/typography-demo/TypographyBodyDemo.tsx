/** @jsxImportSource react */
import { Paragraph, TextLead, TextLarge, TextSmall, TextMuted } from "@ark-preset/react";

export default function TypographyBodyDemo() {
  return (
    <div className="space-y-4">
      <Paragraph>Regular paragraph text with standard styling.</Paragraph>
      <TextLead>Lead paragraph for introducing content.</TextLead>
      <TextLarge>Large styled text.</TextLarge>
      <TextSmall>Small styled text.</TextSmall>
      <TextMuted>Muted secondary text.</TextMuted>
    </div>
  );
}
