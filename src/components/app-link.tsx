import { buttonVariants } from "@/components/ui/button";
import { type VariantProps } from "class-variance-authority";
import { Link, type LinkProps } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type React from "react";

type RequiredToProp = Omit<LinkProps, "to"> & Required<Pick<LinkProps, "to">>;

type AppLinkProps = RequiredToProp &
  ButtonVariants & {
    className?: string;
    children: React.ReactNode;
  };

type ButtonVariants = VariantProps<typeof buttonVariants>;

export default function AppLink({
  variant = "link",
  size = "default",
  className,
  children,
  activeOptions,
  ...linkProps
}: AppLinkProps) {
  return (
    <Link
      className={buttonVariants({
        variant,
        size,
        className: cn(
          "data-[status=active]:bg-primary data-[status=active]:text-white",
          className || "",
        ),
      })}
      activeOptions={{ exact: true, ...activeOptions }}
      {...linkProps}
    >
      {children}
    </Link>
  );
}
