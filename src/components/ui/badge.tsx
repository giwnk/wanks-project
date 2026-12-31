import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-none border-2 border-border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shadow-retro transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground [a]:hover:-translate-x-0.5 [a]:hover:-translate-y-0.5 [a]:hover:shadow-retro-md",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:-translate-x-0.5 [a]:hover:-translate-y-0.5 [a]:hover:shadow-retro-md",
        accent:
          "bg-accent text-accent-foreground [a]:hover:-translate-x-0.5 [a]:hover:-translate-y-0.5 [a]:hover:shadow-retro-md",
        destructive:
          "bg-destructive text-destructive-foreground [a]:hover:-translate-x-0.5 [a]:hover:-translate-y-0.5 [a]:hover:shadow-retro-md",
        outline:
          "bg-card text-foreground [a]:hover:bg-accent [a]:hover:text-accent-foreground",
        ghost:
          "border-transparent shadow-none bg-transparent text-foreground hover:bg-muted",
        link: "border-transparent shadow-none text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
