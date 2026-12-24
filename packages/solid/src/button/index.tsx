import { splitProps, type Component, children } from "solid-js";
import { type ButtonVariants, buttonVariants } from "@ark-preset/core";
import { ark, type HTMLArkProps } from "@ark-ui/solid/factory";

type ButtonProps = HTMLArkProps<"button"> & ButtonVariants;

const Button: Component<ButtonProps> = (props) => {
  const [local, others] = splitProps(props, ["class", "variant", "size", "emphasis", "children"]);

  const resolvedChildren = children(() => local.children);
  return (
    <ark.button
      class={buttonVariants({
        variant: local.variant,
        size: local.size,
        emphasis: local.emphasis,
        class: local.class,
      })}
      {...others}
    >
      {resolvedChildren()}
    </ark.button>
  );
};

export { Button, buttonVariants };
