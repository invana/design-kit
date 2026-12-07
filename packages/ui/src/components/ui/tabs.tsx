import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "../../lib/utils";

/**
 * Density for a tab strip.
 *
 * `sm` (28px) is the application tab strip — a panel's views, a canvas's open
 * tabs. It drops the list's inset background and padding: at that height the
 * tray reads as a second toolbar, and the strip sits directly on the panel's
 * own rule instead.
 *
 * Passed through context rather than as a prop on every part, so a caller sets
 * it once on `<Tabs>` and the list and triggers follow.
 */
type TabsSize = "default" | "sm";

/**
 * How a strip looks. `pill` is the inset tray of filled tabs. `underline` is a
 * page's views: a full-width strip on its own rule, each tab plain text, the
 * open one bold with a primary rule under it, as a page header's tabs are drawn.
 * `tiles` is a strip whose tabs hold any content — a title over a line, an
 * icon, a figure — laid out as given and wrapping; the open tile is tinted
 * primary with the primary rule under it, so a tall tab still reads as chosen.
 */
type TabsVariant = "pill" | "underline" | "tiles";

const TabsSizeContext = React.createContext<TabsSize>("default");
const TabsVariantContext = React.createContext<TabsVariant>("pill");

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> & {
    size?: TabsSize;
    variant?: TabsVariant;
  }
>(({ size = "default", variant = "pill", ...props }, ref) => (
  <TabsVariantContext.Provider value={variant}>
    <TabsSizeContext.Provider value={size}>
      <TabsPrimitive.Root ref={ref} {...props} />
    </TabsSizeContext.Provider>
  </TabsVariantContext.Provider>
));
Tabs.displayName = TabsPrimitive.Root.displayName;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
  const size = React.useContext(TabsSizeContext);
  const variant = React.useContext(TabsVariantContext);
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center text-muted-foreground",
        // The list is the control: its height is on the scale, so it lines up
        // with a button or search beside it. The default's triggers sit inset.
        variant === "underline"
          ? "flex h-control-lg w-full shrink-0 items-stretch justify-start gap-0.5 border-b px-4"
          : variant === "tiles"
            ? "flex h-auto w-full items-stretch justify-start gap-0.5 border-b"
            : size === "sm"
            ? "h-control-sm gap-1"
            : "h-control-md rounded-lg bg-muted p-0.5",
        className,
      )}
      {...props}
    />
  );
});
TabsList.displayName = TabsPrimitive.List.displayName;

/**
 * A tab. `count` is a muted figure after its name — `1 model`, `16 lines`,
 * `1,964 today` — so a reader sees what each view holds before opening it.
 */
const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
    count?: React.ReactNode;
  }
>(({ className, count, children, ...props }, ref) => {
  const size = React.useContext(TabsSizeContext);
  const variant = React.useContext(TabsVariantContext);
  if (variant === "tiles")
    return (
      <TabsPrimitive.Trigger
        ref={ref}
        className={cn(
          "flex flex-1 basis-0 flex-col items-stretch justify-start gap-1 whitespace-normal px-3 py-3 text-left font-normal text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-primary/10 data-[state=active]:text-foreground data-[state=active]:shadow-[inset_0_-2px_0_var(--color-primary)]",
          className,
        )}
        {...props}
      >
        {children}
        {count != null ? <span className="text-sm font-normal text-muted-foreground">{count}</span> : null}
      </TabsPrimitive.Trigger>
    );
  if (variant === "underline")
    return (
      <TabsPrimitive.Trigger
        ref={ref}
        className={cn(
          "inline-flex h-full items-center gap-2 whitespace-nowrap px-3 font-normal text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:shadow-[inset_0_-2px_0_var(--color-primary)]",
          className,
        )}
        {...props}
      >
        {children}
        {count != null ? <span className="text-sm font-normal text-muted-foreground">{count}</span> : null}
      </TabsPrimitive.Trigger>
    );
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        size === "sm" ? "h-control-sm px-2" : "h-full px-3",
        count != null && "gap-1.5",
        "inline-flex items-center justify-center whitespace-nowrap rounded-control font-medium ring-offset-background transition-colors text-muted-foreground hover:text-foreground hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-primary/15 data-[state=active]:text-primary data-[state=active]:ring-1 data-[state=active]:ring-primary/25 data-[state=active]:shadow-sm",
        className,
      )}
      {...props}
    >
      {children}
      {count != null ? <span className="text-sm font-normal text-muted-foreground">{count}</span> : null}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent, type TabsVariant };
