"use client";

import { Avatar as ArkAvatar } from "@ark-ui/react/avatar";
import { avatarVariants } from "@ark-preset/core";

const styles = avatarVariants();

function Root({ className, ...props }: ArkAvatar.RootProps) {
  return <ArkAvatar.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkAvatar.RootProviderProps) {
  return <ArkAvatar.RootProvider className={styles.root({ className })} {...props} />;
}

function Fallback({ className, ...props }: ArkAvatar.FallbackProps) {
  return <ArkAvatar.Fallback className={styles.fallback({ className })} {...props} />;
}

function Image({ className, ...props }: ArkAvatar.ImageProps) {
  return <ArkAvatar.Image className={styles.image({ className })} {...props} />;
}

export const Avatar = { Root, RootProvider, Fallback, Image };
