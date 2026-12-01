"use client";

import { avatarVariants, type AvatarVariants } from "@ark-preset/core";
import { Avatar as AvatarBase } from "./avatar.base";

const Avatar = AvatarBase.Root;
const AvatarFallback = AvatarBase.Fallback;
const AvatarImage = AvatarBase.Image;

export { Avatar, AvatarFallback, AvatarImage, AvatarBase, avatarVariants, type AvatarVariants };
