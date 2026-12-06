/** @jsxImportSource react */
import { RatingGroup, RatingGroupLabel } from "@ark-preset/react";

export default function RatingGroupHalfStarDemo() {
  return (
    <RatingGroup count={5} defaultValue={2.5} allowHalf>
      <RatingGroupLabel>Rate this</RatingGroupLabel>
    </RatingGroup>
  );
}
