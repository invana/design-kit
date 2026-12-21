import { ClassValue } from 'clsx';
import * as React$1 from 'react';
import React__default, { Component, ReactNode, ErrorInfo, ElementType, CSSProperties, ComponentType } from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import useEmblaCarousel, { UseEmblaCarouselType } from 'embla-carousel-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { DialogProps } from '@radix-ui/react-dialog';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as HoverCardPrimitive from '@radix-ui/react-hover-card';
import * as MenubarPrimitive from '@radix-ui/react-menubar';
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import { Questionnaire as Questionnaire$1 } from '@shadcn/react/questionnaire';
import { Separator as Separator$1, Panel, Group } from 'react-resizable-panels';
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { Toaster as Toaster$1 } from 'sonner';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import * as TogglePrimitive from '@radix-ui/react-toggle';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { LucideIcon } from 'lucide-react';

declare function cn(...inputs: ClassValue[]): string;

/**
 * The tones a short muted fact can take — a count, a meta, a version state —
 * and the token class that colours its text. One map, so a nav count and a
 * tree meta in the same tone are the same colour.
 *
 * @example
 * ```tsx
 * <span className={toneText[item.countTone ?? "muted"]}>{item.count}</span>
 * ```
 */
type TextTone = "muted" | "success" | "warning" | "destructive" | "info";
declare const toneText: Record<TextTone, string>;

declare const Accordion: React$1.ForwardRefExoticComponent<(AccordionPrimitive.AccordionSingleProps | AccordionPrimitive.AccordionMultipleProps) & React$1.RefAttributes<HTMLDivElement>>;
declare const AccordionItem: React$1.ForwardRefExoticComponent<Omit<AccordionPrimitive.AccordionItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AccordionTrigger: React$1.ForwardRefExoticComponent<Omit<AccordionPrimitive.AccordionTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const AccordionContent: React$1.ForwardRefExoticComponent<Omit<AccordionPrimitive.AccordionContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Alert: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & VariantProps<(props?: ({
    variant?: "destructive" | "default" | null | undefined;
    tone?: "success" | "warning" | "destructive" | "info" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertTitle: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLHeadingElement> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const AlertDescription: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLParagraphElement> & React$1.RefAttributes<HTMLParagraphElement>>;

declare const AlertDialog: React$1.FC<AlertDialogPrimitive.AlertDialogProps>;
declare const AlertDialogTrigger: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
/** Mounts in the element shown full screen, if any (see `usePortalContainer`), else the body. */
declare function AlertDialogPortal(props: React$1.ComponentProps<typeof AlertDialogPrimitive.Portal>): React$1.JSX.Element;
declare const AlertDialogOverlay: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogContent: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const AlertDialogFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const AlertDialogTitle: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const AlertDialogDescription: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const AlertDialogAction: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogActionProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogCancel: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogCancelProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

/**
 * Sizes are the control scale, so an avatar sits in a row of controls at the
 * row's height: `xs` 22 · `sm` 26 · `md` 32 · `lg` 40px at a 13px root. `lg`
 * is the default — the size it always had. Its initials step down with it.
 */
declare const avatarVariants: (props?: ({
    size?: "xs" | "sm" | "lg" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface AvatarProps extends React$1.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>, VariantProps<typeof avatarVariants> {
}
declare const Avatar: React$1.ForwardRefExoticComponent<AvatarProps & React$1.RefAttributes<HTMLSpanElement>>;
declare const AvatarImage: React$1.ForwardRefExoticComponent<Omit<AvatarPrimitive.AvatarImageProps & React$1.RefAttributes<HTMLImageElement>, "ref"> & React$1.RefAttributes<HTMLImageElement>>;
declare const AvatarFallback: React$1.ForwardRefExoticComponent<Omit<AvatarPrimitive.AvatarFallbackProps & React$1.RefAttributes<HTMLSpanElement>, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;
interface AvatarGroupProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** Show this many and fold the rest into a `+n` avatar. */
    max?: number;
    /** The size of the `+n` avatar — the same as the avatars it follows. */
    size?: AvatarProps["size"];
}
/**
 * Avatars overlapping in a row — who is on a run, a thread, a review — each
 * ringed in the background so the overlap reads as edges. Past `max`, the rest
 * are one `+n`.
 */
declare const AvatarGroup: React$1.ForwardRefExoticComponent<AvatarGroupProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * `variant` is the treatment, `tone` is the meaning.
 *
 * They are separate axes on purpose: "this is a warning" and "this is filled
 * rather than outlined" are different questions, and crossing them into one
 * enum (`warning-soft`, `warning-outline`, …) multiplies into a list nobody can
 * hold. A tone sets two custom properties; the treatments read them. So `tone`
 * recolours `default`, `outline` and `soft`, and leaves `secondary` and
 * `destructive` alone — those are already a colour decision.
 *
 * No pill. A badge sits at control height beside buttons, so it takes the
 * control radius, `rounded-control` (see `@invana/styling` › border radius).
 * Where round *is* the object — a count bubble on a nav item, a state marker —
 * that is `StatusDot` or an explicit `rounded-full`, never a badge variant.
 *
 * One line, always. A badge has a fixed height, so wrapped text would be cut off;
 * in a narrow cell it keeps its width (`whitespace-nowrap`, `shrink-0`) and the
 * cell's other content gives way.
 */
declare const badgeVariants: (props?: ({
    variant?: "destructive" | "default" | "outline" | "secondary" | "soft" | null | undefined;
    tone?: "muted" | "success" | "warning" | "destructive" | "info" | "primary" | "foreground" | null | undefined;
    size?: "xs" | "sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends React$1.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
}
declare function Badge({ className, variant, tone, size, ...props }: BadgeProps): React$1.JSX.Element;

declare const Breadcrumb: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLElement>, HTMLElement>, "ref"> & {
    separator?: React$1.ReactNode;
} & React$1.RefAttributes<HTMLElement>>;
declare const BreadcrumbList: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.OlHTMLAttributes<HTMLOListElement>, HTMLOListElement>, "ref"> & React$1.RefAttributes<HTMLOListElement>>;
declare const BreadcrumbItem: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React$1.RefAttributes<HTMLLIElement>>;
declare const BreadcrumbLink: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>, "ref"> & {
    asChild?: boolean;
} & React$1.RefAttributes<HTMLAnchorElement>>;
declare const BreadcrumbPage: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;
declare const BreadcrumbSeparator: {
    ({ children, className, ...props }: React$1.ComponentProps<"li">): React$1.JSX.Element;
    displayName: string;
};
declare const BreadcrumbEllipsis: {
    ({ className, ...props }: React$1.ComponentProps<"span">): React$1.JSX.Element;
    displayName: string;
};

declare const buttonVariants: (props?: ({
    variant?: "destructive" | "link" | "default" | "outline" | "secondary" | "ghost" | "soft" | null | undefined;
    size?: "default" | "xs" | "sm" | "lg" | "icon-xs" | "icon-sm" | "icon" | "nav-icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

declare const Separator: React$1.ForwardRefExoticComponent<Omit<SeparatorPrimitive.SeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const buttonGroupVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function ButtonGroup({ className, orientation, ...props }: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>): React$1.JSX.Element;
declare function ButtonGroupText({ className, asChild, ...props }: React.ComponentProps<"div"> & {
    asChild?: boolean;
}): React$1.JSX.Element;
declare function ButtonGroupSeparator({ className, orientation, ...props }: React.ComponentProps<typeof Separator>): React$1.JSX.Element;

declare const Card: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardHeader: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardTitle: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardDescription: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardContent: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CardFooter: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
interface CardWithHeaderProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, 'title'> {
    title: string | React$1.ReactNode;
    description?: string | React$1.ReactNode;
    headerClassName?: string;
    contentClassName?: string;
    footerClassName?: string;
    footer?: React$1.ReactNode;
}
declare const CardWithHeader: React$1.ForwardRefExoticComponent<CardWithHeaderProps & React$1.RefAttributes<HTMLDivElement>>;

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselProps = {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: "horizontal" | "vertical";
    setApi?: (api: CarouselApi) => void;
};
declare const Carousel: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & CarouselProps & React$1.RefAttributes<HTMLDivElement>>;
declare const CarouselContent: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CarouselItem: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const CarouselPrevious: React$1.ForwardRefExoticComponent<Omit<ButtonProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const CarouselNext: React$1.ForwardRefExoticComponent<Omit<ButtonProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const Command: React$1.ForwardRefExoticComponent<Omit<{
    children?: React$1.ReactNode;
} & Pick<Pick<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React$1.HTMLAttributes<HTMLDivElement>> & {
    ref?: React$1.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | keyof React$1.HTMLAttributes<HTMLDivElement> | "asChild"> & {
    label?: string;
    shouldFilter?: boolean;
    filter?: (value: string, search: string, keywords?: string[]) => number;
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    loop?: boolean;
    disablePointerSelection?: boolean;
    vimBindings?: boolean;
} & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const CommandDialog: ({ children, ...props }: DialogProps) => React$1.JSX.Element;
declare const CommandInput: React$1.ForwardRefExoticComponent<Omit<Omit<Pick<Pick<React$1.DetailedHTMLProps<React$1.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "key" | keyof React$1.InputHTMLAttributes<HTMLInputElement>> & {
    ref?: React$1.Ref<HTMLInputElement>;
} & {
    asChild?: boolean;
}, "key" | "asChild" | keyof React$1.InputHTMLAttributes<HTMLInputElement>>, "onChange" | "value" | "type"> & {
    value?: string;
    onValueChange?: (search: string) => void;
} & React$1.RefAttributes<HTMLInputElement>, "ref"> & React$1.RefAttributes<HTMLInputElement>>;
declare const CommandList: React$1.ForwardRefExoticComponent<Omit<{
    children?: React$1.ReactNode;
} & Pick<Pick<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React$1.HTMLAttributes<HTMLDivElement>> & {
    ref?: React$1.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | keyof React$1.HTMLAttributes<HTMLDivElement> | "asChild"> & {
    label?: string;
} & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const CommandEmpty: React$1.ForwardRefExoticComponent<Omit<{
    children?: React$1.ReactNode;
} & Pick<Pick<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React$1.HTMLAttributes<HTMLDivElement>> & {
    ref?: React$1.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | keyof React$1.HTMLAttributes<HTMLDivElement> | "asChild"> & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const CommandGroup: React$1.ForwardRefExoticComponent<Omit<{
    children?: React$1.ReactNode;
} & Omit<Pick<Pick<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React$1.HTMLAttributes<HTMLDivElement>> & {
    ref?: React$1.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | keyof React$1.HTMLAttributes<HTMLDivElement> | "asChild">, "heading" | "value"> & {
    heading?: React$1.ReactNode;
    value?: string;
    forceMount?: boolean;
} & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const CommandSeparator: React$1.ForwardRefExoticComponent<Omit<Pick<Pick<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React$1.HTMLAttributes<HTMLDivElement>> & {
    ref?: React$1.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | keyof React$1.HTMLAttributes<HTMLDivElement> | "asChild"> & {
    alwaysRender?: boolean;
} & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const CommandItem: React$1.ForwardRefExoticComponent<Omit<{
    children?: React$1.ReactNode;
} & Omit<Pick<Pick<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "key" | keyof React$1.HTMLAttributes<HTMLDivElement>> & {
    ref?: React$1.Ref<HTMLDivElement>;
} & {
    asChild?: boolean;
}, "key" | keyof React$1.HTMLAttributes<HTMLDivElement> | "asChild">, "onSelect" | "disabled" | "value"> & {
    disabled?: boolean;
    onSelect?: (value: string) => void;
    value?: string;
    keywords?: string[];
    forceMount?: boolean;
} & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const CommandShortcut: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLSpanElement>): React$1.JSX.Element;
    displayName: string;
};

declare const Dialog: React$1.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
/** Mounts in the element shown full screen, if any (see `usePortalContainer`), else the body. */
declare function DialogPortal(props: React$1.ComponentProps<typeof DialogPrimitive.Portal>): React$1.JSX.Element;
declare const DialogClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogOverlay: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
/**
 * The dialog's box. It is capped at the viewport's height less a margin, and is a column: put
 * long content in a `DialogBody` between `DialogHeader` and `DialogFooter` and only the body
 * scrolls, the header and footer staying on screen. A `<form>` (or a `FieldGroup`) may wrap the
 * three — every element between the content and its body becomes a shrinking column, so the cap
 * reaches the body however deep it is nested.
 */
declare const DialogContent: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    /** The ✕ in the corner; every dialog has one. Pass `false` only for a surface that closes by Escape alone, such as a palette. */
    closeButton?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
/**
 * The part of a dialog that scrolls when its content outgrows the cap; `DialogHeader` above it and
 * `DialogFooter` below it stay put. It is ruled edge to edge like them, and reaches a step past
 * its own edges (padding pulled back by a negative margin, and as much scroll padding) so a
 * focused field's ring at the top, bottom or sides is drawn, not clipped by the scroll.
 */
declare const DialogBody: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const DialogFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const DialogTitle: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

declare const DropdownMenu: React$1.FC<DropdownMenuPrimitive.DropdownMenuProps>;
declare const DropdownMenuTrigger: React$1.ForwardRefExoticComponent<DropdownMenuPrimitive.DropdownMenuTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DropdownMenuGroup: React$1.ForwardRefExoticComponent<DropdownMenuPrimitive.DropdownMenuGroupProps & React$1.RefAttributes<HTMLDivElement>>;
/** Mounts in the element shown full screen, if any (see `usePortalContainer`), else the body. */
declare function DropdownMenuPortal(props: React$1.ComponentProps<typeof DropdownMenuPrimitive.Portal>): React$1.JSX.Element;
declare const DropdownMenuSub: React$1.FC<DropdownMenuPrimitive.DropdownMenuSubProps>;
declare const DropdownMenuRadioGroup: React$1.ForwardRefExoticComponent<DropdownMenuPrimitive.DropdownMenuRadioGroupProps & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSubTrigger: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSubTriggerProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSubContent: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSubContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuContent: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuItem: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuCheckboxItem: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuCheckboxItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuRadioItem: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuRadioItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuLabel: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuLabelProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSeparator: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuShortcut: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLSpanElement>): React$1.JSX.Element;
    displayName: string;
};
/**
 * One muted line under an item's name — what the item opens or does
 * (*Build agents and skills once*). Put it last in a `DropdownMenuItem`: the
 * item wraps it onto its own line, under the name rather than under the icon.
 * It is part of the item's accessible name, so a reader hears it too.
 */
declare const DropdownMenuItemDescription: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLSpanElement>): React$1.JSX.Element;
    displayName: string;
};

declare const HoverCard: React$1.FC<HoverCardPrimitive.HoverCardProps>;
declare const HoverCardTrigger: React$1.ForwardRefExoticComponent<HoverCardPrimitive.HoverCardTriggerProps & React$1.RefAttributes<HTMLAnchorElement>>;
declare const HoverCardContent: React$1.ForwardRefExoticComponent<Omit<HoverCardPrimitive.HoverCardContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare function ItemGroup({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function ItemSeparator({ className, ...props }: React$1.ComponentProps<typeof Separator>): React$1.JSX.Element;
declare const itemVariants: (props?: ({
    variant?: "muted" | "default" | "outline" | null | undefined;
    size?: "default" | "xs" | "sm" | null | undefined;
    selected?: boolean | null | undefined;
    dim?: boolean | null | undefined;
    struck?: boolean | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function Item({ className, variant, size, selected, dim, struck, asChild, ...props }: React$1.ComponentProps<"div"> & VariantProps<typeof itemVariants> & {
    asChild?: boolean;
}): React$1.JSX.Element;
declare const itemMediaVariants: (props?: ({
    variant?: "image" | "default" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function ItemMedia({ className, variant, ...props }: React$1.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>): React$1.JSX.Element;
declare function ItemContent({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function ItemTitle({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function ItemDescription({ className, ...props }: React$1.ComponentProps<"p">): React$1.JSX.Element;
declare function ItemActions({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function ItemHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function ItemFooter({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;

declare function Kbd({ className, ...props }: React.ComponentProps<"kbd">): React$1.JSX.Element;
declare function KbdGroup({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;

/**
 * `variant` is how loudly the link asks to be clicked.
 *
 * Three, because three is what the product actually uses and a fourth would be
 * a decision nobody could state:
 *
 * - `default` — a link inside a sentence. Accent-coloured, underlined on hover.
 *   The colour is what marks it as a link while reading; the underline confirms
 *   it under the cursor.
 * - `underlined` — always underlined, accent-coloured. For a link that has to
 *   read as a link **before** the cursor arrives: terms and conditions under a
 *   sign-in button, a citation, anything legal or referential.
 * - `quiet` — muted, brightening to the foreground on hover. A footer link, a
 *   row that happens to be navigable. It is not shouting, and it is not
 *   pretending to be body copy either: the hover is the affordance.
 *
 * Deliberately **not** a `Button` variant. A button performs an act on this
 * page; a link goes somewhere, which is a different promise, a different
 * element and a different set of things a browser will do for you (middle
 * click, copy address, open in a tab). A `<button>` styled as a link takes all
 * of that away, and `Button asChild` around an `<a>` is the escape hatch for
 * the genuinely button-shaped case.
 *
 * No size axis. A link takes the size of the text it sits in — that is what
 * makes it a link *in a sentence* rather than a control dropped into one.
 */
declare const linkVariants: (props?: ({
    variant?: "default" | "underlined" | "quiet" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface LinkProps extends React$1.AnchorHTMLAttributes<HTMLAnchorElement>, VariantProps<typeof linkVariants> {
    /**
     * The destination is outside this app: opens in a new tab, and carries
     * `rel="noreferrer noopener"` so the opened page cannot reach back through
     * `window.opener`.
     *
     * A flag rather than asking every call site to remember `target` and `rel`
     * together — the pair is the thing that is correct, and half of it is a
     * security bug nobody notices.
     */
    external?: boolean;
}
/**
 * A link. An `<a>` with the kit's colours, and the two behaviours an external
 * one needs.
 *
 * It exists because every surface was writing its own — `text-primary
 * hover:underline` here, `text-muted-foreground hover:underline` there — which
 * is four spellings of one object and a colour that drifts the day the accent
 * moves.
 *
 * Routing is the consumer's: this renders an `<a>`, and a router's own `Link`
 * wraps it (`<RouterLink asChild>`) or takes these classes. The kit does not
 * depend on a router, because a component that did could only ever be used with
 * that one.
 */
declare const Link: React$1.ForwardRefExoticComponent<LinkProps & React$1.RefAttributes<HTMLAnchorElement>>;

declare function MenubarMenu({ ...props }: React$1.ComponentProps<typeof MenubarPrimitive.Menu>): React$1.JSX.Element;
declare function MenubarGroup({ ...props }: React$1.ComponentProps<typeof MenubarPrimitive.Group>): React$1.JSX.Element;
declare function MenubarPortal({ ...props }: React$1.ComponentProps<typeof MenubarPrimitive.Portal>): React$1.JSX.Element;
declare function MenubarRadioGroup({ ...props }: React$1.ComponentProps<typeof MenubarPrimitive.RadioGroup>): React$1.JSX.Element;
declare function MenubarSub({ ...props }: React$1.ComponentProps<typeof MenubarPrimitive.Sub>): React$1.JSX.Element;
declare const Menubar: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarTrigger: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const MenubarSubTrigger: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarSubTriggerProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarSubContent: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarSubContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarContent: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarItem: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarCheckboxItem: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarCheckboxItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarRadioItem: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarRadioItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarLabel: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarLabelProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarSeparator: React$1.ForwardRefExoticComponent<Omit<MenubarPrimitive.MenubarSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const MenubarShortcut: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLSpanElement>): React$1.JSX.Element;
    displayname: string;
};

declare const NavigationMenu: React$1.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuProps & React$1.RefAttributes<HTMLElement>, "ref"> & React$1.RefAttributes<HTMLElement>>;
declare const NavigationMenuList: React$1.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuListProps & React$1.RefAttributes<HTMLUListElement>, "ref"> & React$1.RefAttributes<HTMLUListElement>>;
declare const NavigationMenuItem: React$1.ForwardRefExoticComponent<NavigationMenuPrimitive.NavigationMenuItemProps & React$1.RefAttributes<HTMLLIElement>>;
declare const navigationMenuTriggerStyle: (props?: class_variance_authority_types.ClassProp | undefined) => string;
declare const NavigationMenuTrigger: React$1.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const NavigationMenuContent: React$1.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const NavigationMenuLink: React$1.ForwardRefExoticComponent<NavigationMenuPrimitive.NavigationMenuLinkProps & React$1.RefAttributes<HTMLAnchorElement>>;
declare const NavigationMenuViewport: React$1.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuViewportProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const NavigationMenuIndicator: React$1.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuIndicatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Pagination: {
    ({ className, ...props }: React$1.ComponentProps<"nav">): React$1.JSX.Element;
    displayName: string;
};
declare const PaginationContent: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLUListElement>, HTMLUListElement>, "ref"> & React$1.RefAttributes<HTMLUListElement>>;
declare const PaginationItem: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React$1.RefAttributes<HTMLLIElement>>;
type PaginationLinkProps = {
    isActive?: boolean;
} & Pick<ButtonProps, "size"> & React$1.ComponentProps<"a">;
declare const PaginationLink: {
    ({ className, isActive, size, ...props }: PaginationLinkProps): React$1.JSX.Element;
    displayName: string;
};
declare const PaginationPrevious: {
    ({ className, ...props }: React$1.ComponentProps<typeof PaginationLink>): React$1.JSX.Element;
    displayName: string;
};
declare const PaginationNext: {
    ({ className, ...props }: React$1.ComponentProps<typeof PaginationLink>): React$1.JSX.Element;
    displayName: string;
};
declare const PaginationEllipsis: {
    ({ className, ...props }: React$1.ComponentProps<"span">): React$1.JSX.Element;
    displayName: string;
};

declare const Popover: React$1.FC<PopoverPrimitive.PopoverProps>;
declare const PopoverTrigger: React$1.ForwardRefExoticComponent<PopoverPrimitive.PopoverTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const PopoverContent: React$1.ForwardRefExoticComponent<Omit<PopoverPrimitive.PopoverContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

/**
 * `sm` (4px) is the inline meter — a budget bar under a figure, a quota in a
 * row. At that height it reads as part of the number above it rather than as a
 * control, which is the point: nobody drags it.
 */
type ProgressSize = "default" | "sm";
declare const Progress: React$1.ForwardRefExoticComponent<Omit<ProgressPrimitive.ProgressProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    size?: ProgressSize;
} & React$1.RefAttributes<HTMLDivElement>>;

/**
 * `sm` (16px) sits before a label in a chip or a header; `md` (20px) before a
 * heading or a row title.
 */
type ProgressRingSize = "sm" | "md";
interface ProgressRingProps extends Omit<React$1.SVGAttributes<SVGSVGElement>, "children" | "viewBox"> {
    /** How far along, 0–100 like `Progress`. Clamped to that range. */
    value: number;
    /** `sm` is 16px (default), `md` is 20px. */
    size?: ProgressRingSize;
}
/**
 * A small circular progress indicator, drawn before a label ("Setup 2/4").
 * The track is `border`, the arc is `primary`, and the arc starts at 12 o'clock
 * and runs clockwise with a round cap.
 *
 * It is a `progressbar` (with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`);
 * pass `aria-label` to name it, or `aria-hidden` when the label beside it already
 * says the same thing.
 */
declare const ProgressRing: React$1.ForwardRefExoticComponent<ProgressRingProps & React$1.RefAttributes<SVGSVGElement>>;

type NavProps = Pick<ButtonProps, "size" | "variant">;
declare function Questionnaire({ className, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Root>): React$1.JSX.Element;
/**
 * The progress line on its own — a label and a bar filled to `value` (0–1).
 * `QuestionnaireProgress` draws it from the questionnaire's position; a step
 * outside the items, such as a review before submitting, draws it directly.
 */
declare function QuestionnaireProgressBar({ label, value, className, ...props }: React$1.ComponentProps<"div"> & {
    label?: React$1.ReactNode;
    value: number;
}): React$1.JSX.Element;
/**
 * `1 of 3` and a bar that fills as the steps are answered. Pass children to
 * replace the count's words; the bar stays.
 */
declare function QuestionnaireProgress({ className, children, ...props }: Omit<React$1.ComponentProps<typeof Questionnaire$1.Progress>, "render">): React$1.JSX.Element;
declare function QuestionnaireItem({ className, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Item>): React$1.JSX.Element;
declare function QuestionnaireTitle({ className, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Title>): React$1.JSX.Element;
declare function QuestionnaireDescription({ className, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Description>): React$1.JSX.Element;
declare function QuestionnaireChoices({ className, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Choices>): React$1.JSX.Element;
interface QuestionnaireChoiceProps extends React$1.ComponentProps<typeof Questionnaire$1.Choice> {
    /**
     * Where the choice comes from, on the right in mono — `142 open POs`,
     * `pnl.total`. What makes an option read as something the data holds.
     */
    detail?: React$1.ReactNode;
    /**
     * A settled answer: the choice is shown, not offered. Unlike `disabled` it
     * keeps full strength, so the answer still reads.
     */
    readOnly?: boolean;
    /**
     * A short tag or an icon in a box before the choice — `BV`, a store. What
     * the choice is, read before its name.
     */
    lead?: React$1.ReactNode;
    /**
     * A figure on the right, in place of `detail` — the value over its unit,
     * `2,480` over `kg/ha`. What the choice would give, read before picking it.
     */
    figure?: QuestionnaireChoiceFigure;
}
/**
 * The tones the kit draws specially — **suggestions, not a limit.** Anything
 * else renders in the foreground.
 */
type QuestionnaireFigureTone = "success" | "warning" | "error" | (string & {});
interface QuestionnaireChoiceFigure {
    value: React$1.ReactNode;
    unit?: React$1.ReactNode;
    tone?: QuestionnaireFigureTone;
}
declare function QuestionnaireChoice({ children, className, detail, readOnly, disabled, lead, figure, ...props }: QuestionnaireChoiceProps): React$1.JSX.Element;
/** The choice itself — `Delegation`. Sits above an optional description. */
declare function QuestionnaireChoiceTitle({ className, ...props }: React$1.ComponentProps<"span">): React$1.JSX.Element;
/** What the choice means — `Show how work moves to a specialist.` */
declare function QuestionnaireChoiceDescription({ className, ...props }: React$1.ComponentProps<"span">): React$1.JSX.Element;
interface QuestionnaireInputProps extends React$1.ComponentProps<typeof Questionnaire$1.Input> {
    /** The unit, on the right in mono — `%`, `kg/ha`. Open vocabulary. */
    unit?: React$1.ReactNode;
}
declare function QuestionnaireInput({ className, unit, ...props }: QuestionnaireInputProps): React$1.JSX.Element;
declare function QuestionnaireError({ className, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Error>): React$1.JSX.Element;
declare function QuestionnaireActions({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function QuestionnairePrevious({ children, className, size, variant, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Previous> & NavProps): React$1.JSX.Element;
declare function QuestionnaireSkip({ children, className, size, variant, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Skip> & NavProps): React$1.JSX.Element;
declare function QuestionnaireNext({ children, className, size, variant, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Next> & NavProps): React$1.JSX.Element;
declare function QuestionnaireSubmit({ children, className, size, variant, ...props }: React$1.ComponentProps<typeof Questionnaire$1.Submit> & NavProps): React$1.JSX.Element;

declare const ResizablePanelGroup: (props: React.ComponentProps<typeof Group>) => React$1.JSX.Element;
declare const ResizablePanel: typeof Panel;
declare const ResizableHandle: ({ withHandle, className, ...props }: React.ComponentProps<typeof Separator$1> & {
    withHandle?: boolean;
}) => React$1.JSX.Element;

declare const ScrollArea: React$1.ForwardRefExoticComponent<Omit<ScrollAreaPrimitive.ScrollAreaProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const ScrollBar: React$1.ForwardRefExoticComponent<Omit<ScrollAreaPrimitive.ScrollAreaScrollbarProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

interface SegmentedOption {
    /** What the caller gets back. */
    value: string;
    label: React$1.ReactNode;
    /** A second line under the label, smaller and muted — `±1.4 pp`. */
    sub?: React$1.ReactNode;
    disabled?: boolean;
    /**
     * The colour this option takes when picked, where each option means
     * something of its own — a rung of an access ladder. Left out, the pick takes
     * the primary tint (or fill, for `solid`).
     */
    tone?: SegmentedTone;
}
/** A picked option's colour: the status palette, less the dot. */
type SegmentedTone = "foreground" | "muted" | "info" | "success" | "warning" | "destructive";
interface SegmentedControlProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
    options: SegmentedOption[];
    /** Controlled. Pass it with {@link onValueChange}; `null` is no pick. */
    value?: string | null;
    /**
     * Uncontrolled starting option. Defaults to the first, because a reading is
     * never off. `null` starts with none picked — a question not yet answered,
     * where picking the first for the reader would answer it for them.
     */
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    /**
     * The control scale: `xs` (22px) inside a row, `sm` (26px) beside a search
     * or filter chips, `md` (32px, the default — as for every control) in a
     * standalone form.
     */
    size?: "xs" | "sm" | "md";
    /** Fill the width given, each option an equal share of it. */
    stretch?: boolean;
    /**
     * `tint` marks the active option with the primary tint — a reading of the
     * page. `solid` fills it with primary and rules the options apart — an
     * answer to a question, where the pick is the thing being read.
     */
    variant?: "tint" | "solid";
    /**
     * A settled answer: the pick is shown, not offered. Unlike disabling every
     * option it keeps full strength, so the answer still reads.
     */
    readOnly?: boolean;
}
/**
 * One page, read another way.
 *
 * A run has four readings and a step has three — *In order · Layers · Flow ·
 * Lens*, *Overview · Touched · Log* — and each of them is the **same record**
 * drawn differently. That is what this control says and a tab strip does not:
 * tabs own a panel and imply separate content underneath, so four tabs over one
 * trace read as four pages that happen to share a header. A segmented control
 * sits in the pagehead's action slot, beside the chips that describe the record,
 * and says *this is a switch on what you are already looking at*.
 *
 * It is also not `ToggleGroup`. That is a set of independent toggles which may
 * all be off; a reading is never off, so the control is a radio group and is
 * announced as one. Arrow keys move between options, which is what a reader who
 * never leaves the keyboard expects of a radio group.
 *
 * **The frame is the control.** One border around the whole thing, the active
 * option filled with the primary tint and the rest plain — never a border per
 * option, which draws three controls where there is one.
 */
declare const SegmentedControl: React$1.ForwardRefExoticComponent<SegmentedControlProps & React$1.RefAttributes<HTMLDivElement>>;

declare const Sheet: React$1.FC<DialogPrimitive.DialogProps>;
declare const SheetTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
/** Mounts in the element shown full screen, if any (see `usePortalContainer`), else the body. */
declare function SheetPortal(props: React$1.ComponentProps<typeof DialogPrimitive.Portal>): React$1.JSX.Element;
declare const SheetOverlay: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const sheetVariants: (props?: ({
    side?: "bottom" | "left" | "right" | "top" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface SheetContentProps extends React$1.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, VariantProps<typeof sheetVariants> {
}
declare const SheetContent: React$1.ForwardRefExoticComponent<SheetContentProps & React$1.RefAttributes<HTMLDivElement>>;
declare const SheetHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const SheetFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
    displayName: string;
};
declare const SheetTitle: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const SheetDescription: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

declare const TooltipProvider: React$1.FC<TooltipPrimitive.TooltipProviderProps>;
declare const Tooltip: React$1.FC<TooltipPrimitive.TooltipProps>;
declare const TooltipTrigger: React$1.ForwardRefExoticComponent<TooltipPrimitive.TooltipTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const TooltipContent: React$1.ForwardRefExoticComponent<Omit<TooltipPrimitive.TooltipContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

type SidebarContextProps = {
    state: "expanded" | "collapsed";
    open: boolean;
    setOpen: (open: boolean) => void;
    openMobile: boolean;
    setOpenMobile: (open: boolean) => void;
    isMobile: boolean;
    toggleSidebar: () => void;
};
declare function useSidebar(): SidebarContextProps;
declare const SidebarProvider: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLDivElement> & React$1.HTMLAttributes<HTMLDivElement> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const Sidebar: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLDivElement> & React$1.HTMLAttributes<HTMLDivElement> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarTrigger: React$1.ForwardRefExoticComponent<Omit<ButtonProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SidebarRail: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SidebarInset: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLElement>, HTMLElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarInput: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "ref"> & React$1.RefAttributes<HTMLInputElement>>;
declare const SidebarHeader: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarFooter: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarSeparator: React$1.ForwardRefExoticComponent<Omit<Omit<SeparatorPrimitive.SeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarContent: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarGroup: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarGroupLabel: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLDivElement> & React$1.HTMLAttributes<HTMLDivElement> & {
    asChild?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarGroupAction: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLButtonElement> & React$1.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SidebarGroupContent: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarMenu: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLUListElement>, HTMLUListElement>, "ref"> & React$1.RefAttributes<HTMLUListElement>>;
declare const SidebarMenuItem: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React$1.RefAttributes<HTMLLIElement>>;
declare const SidebarMenuButton: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLButtonElement> & React$1.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
    isActive?: boolean;
    tooltip?: string | React$1.ComponentProps<typeof TooltipContent>;
} & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SidebarMenuAction: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLButtonElement> & React$1.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
    showOnHover?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;
declare const SidebarMenuBadge: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarMenuSkeleton: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLDivElement> & React$1.HTMLAttributes<HTMLDivElement> & {
    showIcon?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SidebarMenuSub: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.HTMLAttributes<HTMLUListElement>, HTMLUListElement>, "ref"> & React$1.RefAttributes<HTMLUListElement>>;
declare const SidebarMenuSubItem: React$1.ForwardRefExoticComponent<Omit<React$1.DetailedHTMLProps<React$1.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React$1.RefAttributes<HTMLLIElement>>;
declare const SidebarMenuSubButton: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLAnchorElement> & React$1.AnchorHTMLAttributes<HTMLAnchorElement> & {
    asChild?: boolean;
    size?: "sm" | "md";
    isActive?: boolean;
}, "ref"> & React$1.RefAttributes<HTMLAnchorElement>>;

declare function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;

type ToasterProps = React.ComponentProps<typeof Toaster$1>;
declare const Toaster: ({ ...props }: ToasterProps) => React$1.JSX.Element;

declare function Spinner({ className, ...props }: React.ComponentProps<"svg">): React$1.JSX.Element;

/**
 * Things laid out one after another, a set gap apart: a column (the default)
 * or a row. The layout every screen and story otherwise writes by hand as
 * `flex flex-col gap-4` — so the gaps come from one short scale, in `rem`, and
 * follow the root as the type does.
 *
 * `gap` is the space between, never around: a stack draws no padding, border
 * or background, so it can sit inside anything without changing its frame.
 */
declare const stackVariants: (props?: ({
    direction?: "row" | "column" | null | undefined;
    gap?: "none" | "xs" | "sm" | "lg" | "md" | "xl" | null | undefined;
    align?: "end" | "start" | "center" | "baseline" | "stretch" | null | undefined;
    justify?: "end" | "start" | "center" | "between" | null | undefined;
    wrap?: boolean | null | undefined;
    fill?: boolean | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface StackProps extends React$1.HTMLAttributes<HTMLDivElement>, VariantProps<typeof stackVariants> {
}
declare const Stack: React$1.ForwardRefExoticComponent<StackProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The state of one thing, as a dot.
 *
 * It appears beside almost everything that has a state — a step in a run, an
 * agent in a roster, a dataset, a schedule firing, a node type in a legend.
 * Extracted from `ChatSessionTaskRow`, which had grown its own copy: the same
 * six states were being re-declared per surface, and two of them had already
 * drifted apart.
 *
 * `rounded-full` is correct here and not a violation of the radius rule — a
 * status dot is one of the shapes where round *is* the object, alongside
 * avatars and spinners (see `@invana/styling` › border radius).
 *
 * **A dot is never the only carrier of state.** Every use names the state
 * beside it, or exposes it through `label`. Colour alone fails colour-blind
 * readers, and a `running` pulse fails anyone with motion reduced — which the
 * `motion-reduce` variant below honours by design.
 */
declare const statusDotVariants: (props?: ({
    tone?: "muted" | "success" | "warning" | "info" | "error" | "running" | "queued" | null | undefined;
    size?: "xs" | "sm" | "lg" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface StatusDotProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children">, VariantProps<typeof statusDotVariants> {
    /**
     * What this state is called, for a screen reader.
     *
     * Pass it when the dot is the only thing carrying the state. Omit it when
     * the state is already written beside the dot, so it is not announced twice.
     */
    label?: string;
}
declare const StatusDot: React$1.ForwardRefExoticComponent<StatusDotProps & React$1.RefAttributes<HTMLSpanElement>>;

declare const statusIconVariants: (props?: ({
    state?: "success" | "alert" | "error" | "waiting" | "running" | "queued" | "question" | "cancelled" | null | undefined;
    size?: "sm" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type StatusIconState = "success" | "error" | "running" | "queued" | "waiting" | "question" | "alert" | "cancelled";
interface StatusIconProps extends Omit<React$1.SVGAttributes<SVGSVGElement>, "children">, VariantProps<typeof statusIconVariants> {
    state: StatusIconState;
    /**
     * What this state is called — the accessible name and the tooltip.
     *
     * Pass it whenever the glyph stands alone, which is the reason to use one.
     */
    label?: string;
}
declare const StatusIcon: React$1.ForwardRefExoticComponent<StatusIconProps & React$1.RefAttributes<SVGSVGElement>>;

/**
 * How much room a row gets. The type size never moves — a row is the root size
 * at every density — only the height and the cell padding do.
 *
 * - `compact` — the control scale's `sm`, 26px: a journal, a trace, a
 *   step's output, a log.
 * - `default` — `md`, 32px: a list in an application.
 * - `comfortable` — `lg`, 40px: a table standing alone on a page, a settings
 *   list.
 *
 * The px are at a 13px root. Every density is a ratio of the root, like the
 * type, so a site that sets a 16px root gets proportionally roomier rows.
 */
type TableDensity = "compact" | "default" | "comfortable";
declare const Table: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableElement> & {
    density?: TableDensity;
    /**
     * No box, and nothing wasted on its outside: only the rules between rows
     * are drawn, and the first and last columns sit flush with the text around
     * the table. For a table set into running text — an assistant's answer.
     * A table inside a card or a panel keeps its cell padding and drops only
     * the box, with `bordered={false}`.
     */
    seamless?: boolean;
    /**
     * Draw the box. Off for a wrapper that draws the box itself, as `DataTable`
     * does. `seamless` draws no box either way.
     */
    bordered?: boolean;
} & React$1.RefAttributes<HTMLTableElement>>;
declare const TableHeader: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableBody: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableFooter: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableRow: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableRowElement> & React$1.RefAttributes<HTMLTableRowElement>>;
declare const TableHead: React$1.ForwardRefExoticComponent<React$1.ThHTMLAttributes<HTMLTableCellElement> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCell: React$1.ForwardRefExoticComponent<React$1.TdHTMLAttributes<HTMLTableCellElement> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCaption: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableCaptionElement> & React$1.RefAttributes<HTMLTableCaptionElement>>;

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
declare const Tabs: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    size?: TabsSize;
    variant?: TabsVariant;
} & React$1.RefAttributes<HTMLDivElement>>;
declare const TabsList: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsListProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
/**
 * A tab. `count` is a muted figure after its name — `1 model`, `16 lines`,
 * `1,964 today` — so a reader sees what each view holds before opening it.
 */
declare const TabsTrigger: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & {
    count?: React$1.ReactNode;
} & React$1.RefAttributes<HTMLButtonElement>>;
declare const TabsContent: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const toggleVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const Toggle: React$1.ForwardRefExoticComponent<Omit<TogglePrimitive.ToggleProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React$1.RefAttributes<HTMLButtonElement>>;

declare const ToggleGroup: React$1.ForwardRefExoticComponent<((Omit<ToggleGroupPrimitive.ToggleGroupSingleProps & React$1.RefAttributes<HTMLDivElement>, "ref"> | Omit<ToggleGroupPrimitive.ToggleGroupMultipleProps & React$1.RefAttributes<HTMLDivElement>, "ref">) & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string>) & React$1.RefAttributes<HTMLDivElement>>;
declare const ToggleGroupItem: React$1.ForwardRefExoticComponent<Omit<ToggleGroupPrimitive.ToggleGroupItemProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React$1.RefAttributes<HTMLButtonElement>>;

/**
 * Why a band is not drawn — **and these are three different facts.**
 *
 * - `unrecorded` — nobody wrote this document. A step in flight has no
 *   `result.json` because the interpreter writes it when the row settles.
 * - `purged` — it was written, and retention removed it. The counts and the
 *   outcome stay; the input, the output and the log do not.
 * - `declared-none` — the step declares no such output at all: a `notify` step
 *   returns nothing, and a read under `read_only: true` writes nothing.
 *
 * Collapsing them into one *empty* is the thing this component exists to stop.
 * An empty table claims a step returned an empty result; *purged* claims it
 * returned nothing. Both are lies about a different record.
 */
type AbsenceReason = "unrecorded" | "purged" | "declared-none";
interface AbsenceNoteProps extends React$1.HTMLAttributes<HTMLDivElement> {
    reason: AbsenceReason;
    /** Overrides the word. The engine's own term is better where there is one — `read_only: true`. */
    label?: React$1.ReactNode;
    /** Why, in the record's terms. One or two sentences, and it is not optional in spirit. */
    children?: React$1.ReactNode;
}
/**
 * A band with nothing in it, saying which kind of nothing.
 *
 * It is not `EmptyState`: that invites an action — *load a dataset*, *ask a
 * question* — and there is no action here. A step that recorded nothing is a
 * finished fact about a finished record, and the only thing owed to the reader
 * is which fact it is.
 */
declare const AbsenceNote: React$1.ForwardRefExoticComponent<AbsenceNoteProps & React$1.RefAttributes<HTMLDivElement>>;

/** How much of one field a reader gets, least first. */
type FieldLevel = "sealed" | "hidden" | "metadata_only" | "masked" | "readable";
/** How much of one file path a reader gets, least first. */
type FileAccess = "none" | "read" | "read_write";
type AccessLevel = FieldLevel | FileAccess;
/** Which ladder a level is a rung of: a model's fields, or a file store's paths. */
type AccessLadder = "fields" | "files";
type AccessTone = "foreground" | "destructive" | "muted" | "info" | "warning";
interface AccessRung {
    level: AccessLevel;
    label: string;
    tone: AccessTone;
    /** Drawn before the name, where a rung needs more than its colour: Sealed's lock. */
    icon?: LucideIcon;
}
/**
 * The two ladders, least first, each rung with its name and colour. The colour
 * says how much leaves: foreground with a lock for nothing that a read may even
 * use, destructive for nothing, muted for names only, info for stand-ins or
 * reading, warning for real values or writing.
 */
declare const ACCESS_LADDERS: Record<AccessLadder, AccessRung[]>;
/** The rung of `level`: its name and colour. */
declare const accessRung: (level: AccessLevel) => AccessRung;
interface AccessLevelBadgeProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    level: AccessLevel;
    /** `xs` (22px) in a row, the default; `sm` (26px) beside a filter. */
    size?: "xs" | "sm";
    /** Overrides the rung's name, as in `Read · cap`. */
    label?: React$1.ReactNode;
}
/**
 * One rung of an access ladder: what a reader gets of a field (Sealed · Hidden ·
 * Metadata only · Masked · Readable) or of a path (None · Read · Read and
 * write).
 *
 * The colour is fixed per rung, never chosen by the caller: a reader learns
 * once that warning means real values leave, and every policy, check and event
 * says it the same way. It is a `Badge` with the rung's tone; to pick a rung,
 * use {@link AccessLevelPicker}.
 */
declare function AccessLevelBadge({ level, size, label, className, ...props }: AccessLevelBadgeProps): React$1.JSX.Element;

interface AccessLevelPickerProps extends Omit<SegmentedControlProps, "options" | "value" | "defaultValue" | "onValueChange" | "variant" | "stretch"> {
    /** `fields` (Sealed · Hidden · Metadata only · Masked · Readable) or `files` (None · Read · Read and write). */
    ladder: AccessLadder;
    value: AccessLevel | null;
    onValueChange?: (level: AccessLevel) => void;
    /**
     * Rungs that cannot be picked here — a level a free-text field never takes
     * (Masked). Drawn, so the ladder still reads
     * whole.
     */
    disabledLevels?: AccessLevel[];
}
/**
 * Pick one rung of an access ladder, in one row: a field's level, a path's
 * access, or what fields not listed get.
 *
 * A `SegmentedControl` whose picked rung takes the rung's own colour, as
 * {@link AccessLevelBadge} draws it, so the pick and every badge of that level
 * agree. Defaults to the row scale (`xs`), as it sits in a table row.
 */
declare const AccessLevelPicker: React$1.ForwardRefExoticComponent<AccessLevelPickerProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * How this address stood in the run, or in the rule being read.
 *
 * `denied` and `refused` are two different facts and the boards print both:
 * a **denied** address is what the bound says, read at rest; a **refused** one
 * is what actually happened when a run reached for it. One is a rule, the other
 * is an event, and collapsing them loses *the bound was there and nothing ever
 * tested it*.
 */
type KnownAddressTone = "allowed" | "denied" | "refused" | "untouched";
/**
 * The values the kit draws specially — **suggestions, not a limit.** Anything
 * else renders with the neutral token and its own name.
 */
type AddressTone = KnownAddressTone | (string & {});
/**
 * Split an address so the **participant survives truncation**.
 *
 * `graph_data/model/Deals@1.0.0` is read right-to-left: the last segment is
 * which thing, and the first two are which kind of thing — and the kind is
 * already carried by the `LayerChip` beside it. So the head flexes and clips
 * and the tail is pinned, giving `graph_data/mod…/Deals@1.0.0` rather than the
 * `graph_data/model/Dea…` a plain `truncate` would give.
 *
 * A wildcard pattern is the same shape (`graph_data/model/Deals@*`), and
 * `third_party/**` has no tail to lose.
 */
declare function split(address: string): {
    head: string;
    tail: string;
};
interface AddressChipProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children" | "onClick"> {
    /** `graph_data/model/Deals@1.0.0`, or a pattern — `third_party/**`. */
    address: string;
    tone?: AddressTone;
    /**
     * Open the participant this names. Present makes the chip a button; absent
     * leaves it text, because an address that looks pressable and is not teaches
     * the reader to stop pressing.
     */
    onOpen?: (address: string) => void;
}
/**
 * One participant's address, printed so the participant stays readable.
 *
 * The address is the only identifier there is — the lens matches on it, the
 * ledger records it, the run drawing expands it — so it appears wherever a
 * bound, a touch or a refusal is shown, and it has to survive a narrow column
 * without becoming three of the same string.
 *
 * **It truncates in the middle, not the end.** See {@link split}: the last
 * segment is which thing and the ones before it are which kind, so the kind is
 * what gives way. Clipping the tail would render every model in a Graph as
 * `graph_data/model/…`.
 *
 * The separators sit at half opacity so the segments read as three parts of one
 * name rather than one long token. Monospace for the same reason it is
 * monospace in the ledger: these are compared by eye, down a column.
 */
declare const AddressChip: React$1.ForwardRefExoticComponent<AddressChipProps & React$1.RefAttributes<HTMLSpanElement>>;

/** Where a request stands: waiting on the person, or settled one of three ways. */
type ApprovalState = "pending" | "approved" | "denied" | "expired";
interface ApprovalArgument {
    /** The argument's name, as the tool takes it — `channel`. */
    name: string;
    /** Its value as the person reads it: a stand-in swapped back for them. */
    value: React$1.ReactNode;
}
interface ApprovalCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** The tool, with its server when it has one — `slack › post_message`. */
    tool: React$1.ReactNode;
    /** What the tool does to things — `Create`, `Read`. */
    verb?: React$1.ReactNode;
    /** The tool says it cannot be undone. */
    destructive?: boolean;
    /** Why it waits — `Ask in Case analysts: Explore wants to call it with`. */
    reason?: React$1.ReactNode;
    /** The arguments exactly as they will run. */
    args: ApprovalArgument[];
    state?: ApprovalState;
    /** Under the buttons while it waits — `Expires in 23 h. Slack gets PERSON_1…`. */
    note?: React$1.ReactNode;
    /** Once settled, what happened — `Approved once by you · 09:03 · sent to Slack`. */
    outcome?: React$1.ReactNode;
    /** A decision is on its way: the buttons wait. */
    busy?: boolean;
    onApproveOnce?: () => void;
    /** Left out, the card offers no **Approve for this conversation**. */
    onApproveSession?: () => void;
    onDeny?: () => void;
}
/**
 * A tool call that waits for the person: its job sets the tool to **Ask**.
 *
 * The card shows the call exactly as it will run — the tool, its verb, and
 * every argument with stand-ins swapped back for the reader — because the
 * decision is made on what will be sent, never on the LLM's description of it.
 * Approving runs those arguments as saved; nothing is asked of the LLM again.
 *
 * **Approve once** is the primary action; **Approve for this conversation**
 * lets the tool run again in it without asking; **Deny** tells the LLM no.
 * There is no "always": that is the job's mode, changed where the policy is.
 * Settled, the buttons give way to what happened.
 */
declare const ApprovalCard: React$1.ForwardRefExoticComponent<ApprovalCardProps & React$1.RefAttributes<HTMLDivElement>>;

declare const agentChipVariants: (props?: ({
    kind?: "agent" | "person" | null | undefined;
    inactive?: boolean | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface AgentChipProps extends React$1.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof agentChipVariants> {
    /** A 12px lucide icon, or an `<Avatar>`. */
    icon?: React$1.ReactNode;
    name: React$1.ReactNode;
}
/**
 * Who did this — an agent or a person — as a 22px chip.
 *
 * It appears wherever work has a holder: a task row's assignee, a step's actor,
 * a skill's users, a rule's audience, a proposal's author.
 *
 * Deliberately not a `Badge`. A badge carries a *state* and takes a tone from
 * the status palette; this carries an *identity* and must never look like a
 * status. Same reason it does not take a colour: agents are told apart by name,
 * not by hue.
 */
declare const AgentChip: React$1.ForwardRefExoticComponent<AgentChipProps & React$1.RefAttributes<HTMLSpanElement>>;

/** One published model, and what this session may do with it. */
interface DataReachModel {
    id: string;
    /** `Accounts`, `Funding rounds`. */
    name: string;
    /**
     * Records this session can see, after its slice — not the model's size.
     * `null` or left out while the count is on its way.
     */
    records?: number | null;
    /**
     * What it may do — `["read"]`, `["read", "write"]` — or `"denied"`. An open
     * vocabulary: a product that adds `export` passes it and it is written out.
     */
    access: string[] | "denied";
    /** What the session's view of it is narrowed to — `time 2019 → now · axis announced_at`. */
    slice?: React$1.ReactNode;
}
/** What a session can reach, summed: the models it may read and the records in them. */
declare function summarizeReach(models: DataReachModel[]): {
    readable: number;
    total: number;
    records: number;
    counting: boolean;
};
/** `1.2M`, `84K` — how a record count is written where room is short. */
declare const formatRecords: (n: number) => string;
interface DataReachProps extends React$1.HTMLAttributes<HTMLDivElement> {
    models: DataReachModel[];
    /**
     * Ask for the denied models. Shown only when some are denied; it receives
     * their ids. What a request does is the host's.
     */
    onRequestAccess?: (models: string[]) => void;
}
/**
 * The data a session can reach: every published model, the records it can see
 * in each, what it may do with them, and what its view is narrowed to.
 *
 * **Denied models are listed, muted, never left out.** What a session cannot
 * see is what a bigger question would need, and a list of only what is open
 * would make the agent look more capable than it is. A count still on its way
 * says so (`counting…`) rather than drawing a zero.
 *
 * Counts are what *this session* sees after its slice — a model's full size
 * would overstate what the agent can answer from.
 */
declare const DataReach: React$1.ForwardRefExoticComponent<DataReachProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * What of the Graph's data may accompany a call across the boundary.
 *
 * A **closed** set, because an open one is a list nobody can audit: a reader
 * has to know that what is not named cannot be sent, and that only holds if the
 * vocabulary is fixed.
 */
type EgressClass = "type_names" | "property_names" | "the_question" | "property_values" | "record_ids" | "aggregates" | "everything";
interface EgressListProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** The destination this governs — `llm/anthropic-prod/claude-opus-5`. */
    to: string;
    /** What may be sent. **Empty is the default and means nothing may.** */
    classes?: EgressClass[];
    /**
     * What was actually withheld on a real crossing. Absent reads as a **rule**
     * at rest; present reads as an **event** — see the note below.
     */
    cut?: EgressClass[];
}
/**
 * Per destination: what may be sent, and what was cut.
 *
 * **Egress is declared per destination, on the rule that matched it.** A
 * run-wide setting would have to be the strictest of its destinations, which is
 * the least useful one — so this component is always about *one* address, and a
 * surface showing several renders several.
 *
 * **Reading a thing and sending it are different permissions.** A query may
 * filter on `Deal.revenue` while the value never enters a prompt — used to
 * **compute**, not to **reason**. That is the distinction this list exists to
 * make visible, and it is why `property_values` being absent is worth as much
 * screen as the classes that are present.
 *
 * **`cut` is what makes it evidence rather than configuration.** The same
 * component states the bound before a run and what the bound actually withheld
 * after one; without `cut`, a reader cannot tell a rule that did work from a
 * rule that never bit.
 *
 * An empty `classes` is drawn in words, because the lens default is `[]` and a
 * blank row would read as *not configured* rather than *nothing may leave*.
 */
declare const EgressList: React$1.ForwardRefExoticComponent<EgressListProps & React$1.RefAttributes<HTMLDivElement>>;

interface AgentHeaderProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** What the session is — its name, or a switcher that lists the others. */
    title: React$1.ReactNode;
    /** Who is answering — `Analyst`, `v2`, `sonnet-5.5`. */
    agent?: {
        name: string;
        version?: string;
        model?: string;
    };
    /** Where the session is — `running…`, `needs input (1)`, `idle`. `short` is said under 420px. */
    status?: {
        tone: NonNullable<StatusDotProps["tone"]>;
        label: string;
        short?: string;
    };
    /** At the end of the first line — a menu of the session's actions, a close. */
    actions?: React$1.ReactNode;
    /** The data the session can reach: the whole world it opened on, or an access group's share. */
    access?: {
        kind: "world" | "group";
        label: string;
        models?: DataReachModel[];
    };
    /** The lens the session reads through — `Funding watch`. */
    lens?: string;
    /** Tokens spent of the session's budget. Tokens, never money. */
    budget?: {
        used: number;
        limit: number;
    };
    /** The rules it runs under: the strictest as the badge, every one in its popover. */
    governance?: {
        summary: string;
        rules?: {
            label: string;
            value: string;
        }[];
        egress?: {
            to: string;
            classes?: EgressClass[];
        }[];
    };
    /** The marks before the access, the lens and the governance badge. The kit ships no icons. */
    icons?: {
        world?: React$1.ReactNode;
        group?: React$1.ReactNode;
        lens?: React$1.ReactNode;
        governance?: React$1.ReactNode;
    };
    /** Ask for the denied models — their ids. Shown in the data reach when some are denied. */
    onRequestAccess?: (models: string[]) => void;
    /** The host's settings, at a section — `data`, `governance`. Shown as a link in each popover. */
    onOpenSettings?: (section: "data" | "governance") => void;
}
/**
 * The header of an agent's session: who is answering and where it stands,
 * then what it can reach and the rules it runs under.
 *
 * Line one is the session, the agent and its status, and the host's actions.
 * Line two — drawn when any of it is given — is the data reach (opens every
 * model, the records this session sees in each, and what it may do), the
 * lens, the token budget and the governance badge (opens the rules and what
 * may leave, per destination). Under 420px of its own width the second line
 * keeps its marks and counts and drops the words.
 *
 * Plain props, no conversation: pass it as a `ChatSession`'s `header`, or
 * over a run view or a board that shows the same session.
 */
declare const AgentHeader: React$1.ForwardRefExoticComponent<AgentHeaderProps & React$1.RefAttributes<HTMLDivElement>>;

/** Who wrote it: a person, by initials, or the assistant, by its star. */
type AuthorKind = "person" | "assistant";
/** A person's tint — one of the theme's tones, so it reads in both themes. */
type AuthorTone = "primary" | "success" | "warning" | "info" | "muted";
interface AuthorMarkProps extends React$1.HTMLAttributes<HTMLSpanElement> {
    kind?: AuthorKind;
    /** Shown to assistive tech and as the tooltip — `Priya Nair`, `Assistant`. */
    name: string;
    /** Two letters at most. Default: the name's first letters. */
    initials?: string;
    tone?: AuthorTone;
    size?: "sm" | "md";
}
/** `Priya Nair` → `PN`; one word → its first letter. */
declare function initialsOf(name: string): string;
/**
 * Who wrote a thing, at the size of a line of text.
 *
 * A person is their initials on a soft tint; the assistant is its star, in the
 * primary colour, never initials — so a reader tells the two apart at a glance
 * in a list of annotations, a card's foot or a row's meta line. The name is the
 * accessible label; the mark is the picture of it.
 */
declare const AuthorMark: React$1.ForwardRefExoticComponent<AuthorMarkProps & React$1.RefAttributes<HTMLSpanElement>>;

/** An annotation's colour, by name. Each is a theme token, never a hex. */
type AnnotationColor = "amber" | "blue" | "green" | "red" | "grey";
/** The edge and the tint of each colour. */
declare const ANNOTATION_COLOR: Record<AnnotationColor, {
    edge: string;
    tint: string;
    text: string;
}>;
interface AnnotationAuthor {
    name: string;
    kind?: AuthorKind;
    initials?: string;
    tone?: AuthorTone;
}
interface AnnotationCardValue {
    /** The property — `on_time`. */
    prop: string;
    /** What the record holds now — `64%`. */
    now: string;
    /** What it held when the annotation was written. Differing from `now`, the card says so. */
    then?: string;
}
interface AnnotationCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** What it says. */
    text?: React$1.ReactNode;
    color?: AnnotationColor;
    /** On one value of the record: its property and value, above the text. */
    value?: AnnotationCardValue;
    /** The graph cannot answer this: *Not in the data*, above the text. */
    gap?: boolean;
    author: AnnotationAuthor;
    /** Beside the author — `2 Oct`, `Answer 5`. */
    meta?: React$1.ReactNode;
    /**
     * Seen only in one session — the card is dashed and carries this tag
     * (`Session`, a session's title). Omitted, it is the graph's.
     */
    sessionTag?: React$1.ReactNode;
    /** Drawn in place of the text while it is written — a textarea. */
    editor?: React$1.ReactNode;
    /** Under the foot — *Add to the graph · Dismiss*. */
    actions?: React$1.ReactNode;
    selected?: boolean;
}
/**
 * One annotation, as it sits beside the record it is about.
 *
 * Its colour is a left edge and a soft tint, so a card reads as a note *on*
 * something rather than a panel of its own. The foot says who wrote it and
 * when; a value annotation leads with the value it is about, and says *Was 71%
 * when noted* once the record no longer holds what it was written against —
 * the annotation never rewrites itself. A card seen only in one session is
 * dashed and tagged, which is how it is told apart from the graph's.
 *
 * The card knows nothing of where it is drawn — a board overlay places it
 * beside its record, a list draws it inline.
 */
declare const AnnotationCard: React$1.ForwardRefExoticComponent<AnnotationCardProps & React$1.RefAttributes<HTMLDivElement>>;
/** Seen only in one session: a dashed tag with its name, truncated to one line. */
declare function SessionTag({ className, children, ...props }: React$1.HTMLAttributes<HTMLSpanElement>): React$1.JSX.Element;

/** The anchor's shape: a record, one of its values, a set or path, a group. */
type AnnotationKind = "note" | "value" | "highlight" | "group";
interface AnnotationRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onSelect"> {
    kind: AnnotationKind;
    color?: AnnotationColor;
    /** What it says — or a group's name. Two lines at most. */
    text: React$1.ReactNode;
    /** What it is on, in the record's own words — `DXB · on_time`, `7 records`. */
    where: React$1.ReactNode;
    author: AnnotationAuthor;
    /** After the author — `2 Oct`, `Answer 1`. */
    meta?: React$1.ReactNode;
    sessionTag?: React$1.ReactNode;
    /** A walkthrough step it is shown in — `Step 2`. */
    step?: React$1.ReactNode;
    /** The value changed since it was written. */
    changed?: boolean;
    /** Its record is gone from the graph. */
    gone?: boolean;
    /** Not drawn on this board — hidden, or its record not loaded. */
    dimmed?: boolean;
    selected?: boolean;
    onSelect?: () => void;
    /** At the row's end — an eye, *Load*. */
    trailing?: React$1.ReactNode;
}
/**
 * One annotation in a list — the Annotations panel's row.
 *
 * The kind is the tile on the left, in the annotation's colour; the text leads,
 * two lines at most; under it, mono, what it is on, then who wrote it, then
 * the marks a reader scans for: changed since written, record gone, seen only
 * in one session, the walkthrough step it is shown in. The whole row selects;
 * `trailing` holds the row's own control, outside that button.
 */
declare const AnnotationRow: React$1.ForwardRefExoticComponent<AnnotationRowProps & React$1.RefAttributes<HTMLDivElement>>;

interface AppStatusBarProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** The dot's tone for `state`: `active` (default, green), `running`, `draft`, `review`, `error`. */
    tone?: "active" | "running" | "draft" | "review" | "error" | null;
    /**
     * Left: what the session is — `airways · Neo4j · healthy`. A status dot (set by
     * `tone`) then the text, which stays muted: the dot carries the state.
     */
    state?: React$1.ReactNode;
    /** Middle: what the session holds — `4 models · 13 node · 27 edge types`. */
    children?: React$1.ReactNode;
    /**
     * A coloured note after the middle — `valid`, `staged`, `invalid`: a dot and
     * text in the `flagTone` colour. Absent by default.
     */
    flag?: React$1.ReactNode;
    /** Tone of `flag`. Defaults to `success`. */
    flagTone?: "success" | "warning" | "error";
    /** Loads running now, right-hand: a pulsing dot and "*N* running". Hidden at 0 or unset. */
    running?: number;
    /** The theme name (or a theme menu) at the right, after a rule. */
    theme?: React$1.ReactNode;
    /** Right-hand slot after the theme, behind a rule. The build version, usually. */
    end?: React$1.ReactNode;
}
/**
 * The `sm` line at the bottom of the window — a control's height, on the
 * chrome surface.
 *
 * Left to right: the session (dot + text), what it holds, an optional coloured
 * flag, then — pushed right — loads running, the theme, and the build.
 *
 * It describes the **session**, not the screen: what is loaded, what state it
 * is in, which build is running. That is why it barely changes as you navigate
 * — a status bar that flickered with every route would stop being somewhere the
 * eye can rest.
 */
declare const AppStatusBar: React$1.ForwardRefExoticComponent<AppStatusBarProps & React$1.RefAttributes<HTMLDivElement>>;

/** One filter that is narrowing a list right now. */
interface AppliedFilter {
    /** The key the list is filtered by — `agent`, `status`, `since`. */
    field: string;
    /** What the reader calls the field — `agent`. */
    title: string;
    /** The value as the list's query holds it — `route-auditor`. */
    value: string;
    /** The value as the reader reads it — `Route Auditor`. */
    label: string;
}
interface AppliedFiltersProps extends React$1.HTMLAttributes<HTMLDivElement> {
    filters: AppliedFilter[];
    /** Drop one filter; receives its field and value. */
    onRemove?: (field: string, value: string) => void;
    /** Drop every filter at once. Without it there is no `Clear all`. */
    onClearAll?: () => void;
    /** Who applied them, when it was not the reader — `the assistant` reads `set by the assistant`. */
    setBy?: string;
}
/**
 * The filters narrowing a list, read back as one line over it.
 *
 * `Filtered`, then a chip per filter — `status not served` — each with the ×
 * that drops that one, then who set them when it was not the reader (a link
 * the assistant opened arrives already filtered), then `Clear all` at the far
 * end. It is the answer to "why are only two rows here?", so it draws nothing
 * when nothing is filtered.
 *
 * The chips are `FilterChip`s in `readOnly`: shown, not picked. The list's own
 * `FilterBar` is where a filter is chosen; this is where it is seen and undone.
 */
declare const AppliedFilters: React$1.ForwardRefExoticComponent<AppliedFiltersProps & React$1.RefAttributes<HTMLDivElement>>;

interface Artifact {
    /** The file's name as the step wrote it — `rows-1284.csv`. */
    name: React$1.ReactNode;
    /** What produced it — `interpreter`, `export`, `rejects`, `input`. */
    kind?: React$1.ReactNode;
    size?: React$1.ReactNode;
    /**
     * **The address.** The same bytes produced twice are one artifact, so the
     * digest — eight characters, mono — is what a reader quotes, not the name.
     */
    digest?: React$1.ReactNode;
    /** When it landed, on the run's own clock — `+76.8s`. */
    written?: React$1.ReactNode;
    /**
     * Retention has taken the bytes. The row stays and is struck: *this file
     * existed and is gone* is a different fact from *no file was written*.
     */
    gone?: boolean;
    /** A glyph before the name, in `list` — the file's type. Passed in: the kit ships no icon set. */
    icon?: React$1.ReactNode;
}
interface ArtifactTableProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    files: Artifact[];
    /**
     * `table` (default) — the step's full record: header, kind, written, and an
     * Open / Download per row. `list` — name, size and digest in bare rows, for
     * the files an answer hands over, where the header and buttons would
     * outweigh two or three names.
     */
    variant?: "table" | "list";
    onOpen?: (file: Artifact, index: number) => void;
    onDownload?: (file: Artifact, index: number) => void;
    /** Anything else a row offers. Replaces the two defaults when given. */
    renderActions?: (file: Artifact, index: number) => React$1.ReactNode;
}
/**
 * The files a step left behind.
 *
 * A file is the one thing a step produces that outlives the reading of it, and
 * it is **addressed by digest** — which is why the digest is drawn beside the
 * name rather than hidden behind a tooltip: a file that outlives its run is
 * still reachable, and two runs that produced the same bytes produced one
 * artifact.
 *
 * Rejected records are a file like any other. That is what makes `18 rejected`
 * something a person can open instead of a dead count.
 *
 * **A step that left nothing draws no table.** Absence is the caller's to
 * render — see `AbsenceNote` — because an empty table here would claim the step
 * wrote an empty file.
 */
declare const ArtifactTable: React$1.ForwardRefExoticComponent<ArtifactTableProps & React$1.RefAttributes<HTMLDivElement>>;
interface ArtifactCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    file: Artifact;
    /** The line under the name — `48 KB · kept for 7 days`, `412 rows · missing store code`. */
    note?: React$1.ReactNode;
    /** At the right — a `Download` button, or a tag saying what the file is. */
    aside?: React$1.ReactNode;
}
/**
 * One file, as the whole of what an answer hands over: its type, its name,
 * what it holds and what to do with it. Several files are an `ArtifactTable`.
 */
declare const ArtifactCard: React$1.ForwardRefExoticComponent<ArtifactCardProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The capabilities Invana ships today — **suggestions, not a limit.**
 *
 * These are what {@link Bound} autocompletes to. They bind nothing: a product
 * that adds a `vector_write` bound as it grows passes `"vector_write"` and the
 * chip draws it. The catalogue groups by these and an envelope ceilings them,
 * but that is the *runtime's* vocabulary to police — a chip that refused to
 * render an unknown bound would make the design kit a release blocker for
 * every new capability.
 */
type KnownBound = "none" | "network" | "graph_read" | "graph_write" | "schema_write" | "ingest" | "llm" | "plan_write" | "work_write";
/**
 * What a callable may spend — any identifier at all.
 *
 * `(string & {})` keeps the known set autocompleting while accepting anything
 * else without a cast. See {@link KnownBound}.
 */
type Bound = KnownBound | (string & {});
/**
 * What each bound is painted with — **the kit ships no hues.**
 *
 * Which colour means `schema_write` is a product's decision. Four of the nine
 * were only ever data-palette slots picked for being distinguishable from one
 * another, which is exactly the kind of choice a component should not be
 * making on a consumer's behalf; and holding the map forced every consumer
 * onto a stylesheet that defines those slots, which is how `bg-data-*` came to
 * be dead in the precompiled `@invana/ui/styles.css` without anyone noticing.
 *
 * Values are class strings, so a surface spends whatever its own Tailwind
 * build has — a data-palette token, a status token, a brand colour. A bound
 * left out draws in the neutral.
 */
type BoundPalette = Partial<Record<Bound, string>>;
interface BoundChipProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    bound: Bound;
    /**
     * Render the swatch alone, for somewhere the name is already written beside
     * it. Use sparingly — see the note on colour below.
     */
    swatchOnly?: boolean;
    /** What to call it, when the identifier is not what this surface says. */
    label?: React$1.ReactNode;
    /**
     * This chip's swatch class, given directly — `bg-data-violet`, `bg-violet-500`.
     * The shortest path when a call site draws one chip and knows its bound.
     * Wins over {@link BoundChipProps.palette}.
     */
    swatch?: string;
    /**
     * What the bounds are painted with, when a caller draws several and would
     * rather state the map once. Only this chip's own bound is read.
     */
    palette?: BoundPalette;
}
/**
 * What a task is allowed to spend, as a swatch and a name.
 *
 * It appears on a task node in a flow, in a run's record header, on a catalogue
 * row and in the parameter form's contract card — everywhere a reader has to
 * know *what this act costs* before reading what it does.
 *
 * **The name is always there.** The swatch is a scanning aid, not the carrier:
 * nine hues cannot be told apart reliably, several pairs are close, and a
 * colour-blind reader gets nothing from any of them. `swatchOnly` exists for
 * the one case where the name is already printed next to the chip.
 *
 * Deliberately not a `Badge`. A badge carries *state* and takes a tone from the
 * status palette; a bound is a fixed property of a callable and must not read
 * as "this went well" because it happens to be green.
 */
declare const BoundChip: React$1.ForwardRefExoticComponent<BoundChipProps & React$1.RefAttributes<HTMLSpanElement>>;

interface BrandMarkProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    /** Whose mark this is — "Neo4j". The monogram is drawn from it when there is no `src`. */
    name: string;
    /**
     * The logo, as a URL or a `data:` URI. Drawn through `<img>`, never inlined,
     * so an SVG from a third-party package cannot run script.
     */
    src?: string | null;
    /** `sm` sits in a breadcrumb or a nested row, `md` in a list row, `lg` on a card or a header. */
    size?: "sm" | "md" | "lg";
}
/** Two characters: the first, then the first capital or digit after it ("Neo4j" → "N4", "TinkerGraph" → "TG"). */
declare function monogram(name: string): string;
/**
 * A logo in a rounded tile — a connector, a vendor, a source — or, without
 * one, a two-letter monogram on a colour its name always picks. It is
 * decoration beside the name it stands for, so screen readers skip it.
 */
declare function BrandMark({ name, src, size, className, ...props }: BrandMarkProps): React$1.JSX.Element;

interface ButtonWithTooltipProps extends ButtonProps {
    tooltip: React__default.ReactNode;
}
declare function ButtonWithTooltip(props: ButtonWithTooltipProps): React__default.JSX.Element;

interface CannotAnswerCardProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** What the graph does not hold. One sentence, in the graph's own terms. */
    children?: React$1.ReactNode;
    /**
     * What would change the answer — an import, a connector, a missing model.
     *
     * Not optional in spirit. A refusal without a next step is a dead end, and the
     * reader is left unable to tell "never" from "not yet".
     */
    remedy?: React$1.ReactNode;
    /** Overrides the label. Defaults to `cannot answer`. */
    label?: React$1.ReactNode;
    /**
     * `info` for an answer given in part: the card says which part the data
     * does not hold, above the answer that covers the rest.
     */
    tone?: "default" | "info";
}
/**
 * The graph does not hold what was asked.
 *
 * One of the four run outcomes, and its own component rather than a variant
 * (DS8) — because it is neither a failure nor an empty answer, and it must not
 * be reachable by flipping a prop on either.
 *
 * Dashed, and with **no citation strip**: there is nothing to cite, and an empty
 * strip would read as an uncited claim. This is the surface that keeps the
 * system's promise that it says so when it cannot answer.
 */
declare const CannotAnswerCard: React$1.ForwardRefExoticComponent<CannotAnswerCardProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The classes of participant Invana ships today — **suggestions, not a limit.**
 *
 * These are what {@link Layer} autocompletes to. They bind nothing: a product
 * that grows a `vector_store` layer next week passes `"vector_store"` and every
 * component here draws it, because a component that had to be edited before a
 * developer could name a new layer is a component that owns the product's
 * vocabulary.
 *
 * `agent` is the **spine**: the runtime itself, which does the participating
 * rather than being a participant, and is never governed. Nothing in this file
 * knows that — the surface that draws the layers says so.
 */
type KnownLayer = "graph_data" | "llm" | "third_party" | "cache" | "human" | "agent";
/**
 * What a participant **is** — any identifier at all.
 *
 * `(string & {})` is what keeps both halves: the known set still autocompletes
 * and still documents itself, while an unknown string is accepted without a
 * cast. Widening this to plain `string` would silently drop the suggestions;
 * narrowing it back to the union would make the kit the gatekeeper of a
 * vocabulary it does not own.
 */
type Layer = KnownLayer | (string & {});
/**
 * What a reader calls the layer: the identifier with its underscores opened up.
 *
 * Derived rather than looked up — a table would have to be edited for every
 * layer a product adds, and for all six Invana ships today the table said
 * exactly this anyway (`graph_data` → `graph data`). A layer that wants
 * something else passes `label`.
 */
declare const layerLabel: (layer: Layer) => string;
/**
 * How one layer is painted. **The kit ships no hues** — a consumer supplies
 * these, because which colour means `llm` is a product's decision and not a
 * component's.
 *
 * Both are class strings rather than colours, so a surface spends whatever
 * palette its own Tailwind build already has: `bg-data-violet` from
 * `@invana/styling`, a brand token, a plain `bg-violet-500`. A component that
 * held the map would force every consumer onto the kit's palette *and* onto a
 * stylesheet that defines it — which is how `bg-data-*` came to be dead in the
 * precompiled `@invana/ui/styles.css` without anyone noticing.
 *
 * It is passed to the component that draws, as a prop, every time — never
 * installed once for a tree. A caller restating its palette at four call sites
 * is the honest cost: the alternative hides *which* colours a drawing is using
 * behind a provider somebody else mounted.
 *
 * - `swatch` is the **solid mark**: the dot beside a name, the rail down a bar.
 * - `tint` is the **wash**: a bar's ground and edge together. Keep it faint —
 *   it sits *behind* text, so a hue dark enough to label in is a hue too dark
 *   to wash with.
 * - `text` is the hue **as type**: a participant address written in its layer's
 *   colour, so `model/Orders@v2` and the `graph data` dot above it are visibly
 *   the same thing. This is the one that has to clear a contrast floor, which
 *   is why it is yours to choose and separate from `swatch` — the token that
 *   makes a legible 6px dot is often not the one that makes legible 13px mono.
 */
interface LayerPaint {
    /** The solid mark — `bg-data-violet`. */
    swatch?: string;
    /** The wash, ground and edge — `border-data-violet/35 bg-data-violet/10`. */
    tint?: string;
    /** The hue as type, for an address that should read as its layer — `text-data-violet`. */
    text?: string;
}
/**
 * What each layer is painted with. Partial on purpose: a layer left out falls
 * back to the neutral, which is a legible answer rather than a blank one.
 */
type LayerPalette = Partial<Record<Layer, LayerPaint>>;
/**
 * One layer's paint, with the neutral filled in for anything unsaid — so a
 * caller never branches on `undefined` to draw a dot.
 *
 * There is no provider and no context. Colour arrives as the `palette` prop on
 * the component that draws, every time: a chip painted from somewhere up the
 * tree is a chip whose colour you cannot find by reading its call site.
 */
declare const layerPaint: (palette: LayerPalette | undefined, layer: Layer) => Required<LayerPaint>;
interface LayerChipProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    layer: Layer;
    /**
     * How many participants this layer holds — `graph data 4`. Omit where the
     * count is already in the row, and note that `0` is a fact worth printing:
     * *nothing is configured* reads differently from *nothing matched*.
     */
    count?: number;
    /** What to call it, when {@link layerLabel} is not what this surface says. */
    label?: React$1.ReactNode;
    /**
     * The layer is closed, empty or out of view: the swatch drops to the muted
     * token and the label goes with it. The chip stays legible — this is *not
     * in play*, never *not there*.
     */
    dim?: boolean;
    /**
     * This chip's swatch class, given directly — `bg-data-violet`, `bg-violet-500`.
     * The shortest path when a call site draws one chip and knows its layer.
     * Wins over {@link LayerChipProps.palette}.
     */
    swatch?: string;
    /**
     * What the layers are painted with, when a caller draws several and would
     * rather state the map once. Only this chip's own layer is read.
     */
    palette?: LayerPalette;
}
/**
 * One class of participant, as a swatch and a name.
 *
 * It heads a `LayerSection`, names a layer's row in a run's `Gantt`, and counts a layer in
 * the Worlds drawer — everywhere a reader has to know *what kind of thing this
 * is* before reading which one.
 *
 * **The name is always there.** Six hues cannot be told apart reliably and a
 * colour-blind reader gets nothing from any of them: the swatch speeds up
 * scanning a list you can already read, and carries nothing on its own.
 *
 * Deliberately not a `Badge` and deliberately not `BoundChip`. A badge carries
 * *state* from the status palette; a bound is what a callable may **spend**; a
 * layer is what a participant **is**. The two chips co-occur on the agent
 * boards, which is why they never share a hue.
 */
declare const LayerChip: React$1.ForwardRefExoticComponent<LayerChipProps & React$1.RefAttributes<HTMLSpanElement>>;

/** The four roles a plan may name. Fixed — `tier` would not survive a re-cast. */
type CastRole = "extract" | "decide" | "judge" | "embed";
/**
 * One thing a lens does to the world it is read against.
 *
 * A closed set, because the drawer's job is *what does this narrow* answered at
 * a glance, and a free-text summary is a sentence each caller writes
 * differently. Empty means the lens narrows nothing — which is a real state and
 * the row says so in words, never with a blank.
 */
type Narrowing = {
    kind: "allow";
    count: number;
} | {
    kind: "deny";
    count: number;
} | {
    kind: "sliced";
} | {
    kind: "excludes";
    properties: string[];
} | {
    kind: "closes";
    layers: Layer[];
} | {
    kind: "casts";
    roles: CastRole[];
};
interface LensUsage {
    /** How many runs opened under this lens. `0` is printed, not hidden. */
    runs: number;
    /** Already humanised — `2h ago`. The row does not own a clock. */
    lastUsed?: string;
}
interface LensRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
    name: string;
    narrows?: Narrowing[];
    usage?: LensUsage;
    selected?: boolean;
    onSelect?: (name: string) => void;
    /**
     * What the layers of a `closes` narrowing are painted with. Omitted, those
     * chips draw in the neutral.
     */
    palette?: LayerPalette;
}
/**
 * One world in the Worlds drawer: its name, what it narrows, and how used it is.
 *
 * **What it narrows is chips, not prose.** A world is picked by comparing it
 * with the four above it, and four sentences do not compare — six fixed kinds
 * of narrowing do. `closes` renders its layers as `LayerChip`s because *which*
 * layer is closed is the part being compared.
 *
 * **A world that narrows nothing says so in words.** `Everything` is a real
 * world and the default one; a blank row would read as a world whose summary
 * failed to load, which is the opposite of the reassurance it is there to give.
 *
 * **Usage is a fact, not a ranking.** `used in 34 runs · last 2h ago` tells a
 * reader whether they are about to edit something live. It never sorts the list
 * — a world used once may be the one that matters, and a list that reorders
 * itself under you cannot be scanned twice.
 */
declare const LensRow: React$1.ForwardRefExoticComponent<LensRowProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The four roles, in the order a run spends them. Fixed, and **always all four**
 * — see the note on the component.
 */
declare const CAST_ROLES: CastRole[];
/** Where a resolved address came from. Innermost wins. */
type CastSource = "todo" | "plan" | "agent" | "shipped";
interface CastResolution {
    role: CastRole;
    /** `null` when nothing casts the role and no shipped default resolves it. */
    address: string | null;
    allowed: boolean;
    /** The rule that denied it, when one did — so a refusal names its bound. */
    ruleMatched?: string | null;
    source?: CastSource;
}
interface CastTableProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** What the lens itself casts: role → model address. Partial is normal. */
    cast?: Partial<Record<CastRole, string>>;
    /**
     * The same four roles after resolution — innermost wins, then checked against
     * the effective rules. Absent leaves the table read as *what this lens says*
     * rather than *what a run would get*.
     */
    resolved?: CastResolution[];
    readOnly?: boolean;
    /** Passed to the table: no box, outer columns flush — for a cast set into running text. */
    seamless?: boolean;
    /** Passed to the table: off drops the box and keeps the cell padding — for a cast inside a panel. */
    bordered?: boolean;
}
/**
 * `role → resolves to → why this one`, four fixed rows.
 *
 * A plan names a **role**, not a model: `decide` says *how much this matters*,
 * which stays true when the line-up moves, in a way `tier` and a hard-coded
 * model id do not. The cast is what turns the role into an address.
 *
 * **All four rows, always — including the ones nothing casts.** A table that
 * showed only what was set would make *nothing casts `judge`* invisible, and
 * that is precisely the state worth seeing before a run opens: it is the one
 * that falls to a shipped default, which may name a model this Graph is not
 * credentialed for.
 *
 * **The cast is not a bound.** It picks *within* the rules and never widens
 * them: innermost wins, and the resolved address is then checked against the
 * effective rules and refused by name if denied. That is why a denied row names
 * the rule rather than just going red — the recourse is to edit that rule, and
 * the reader has to know which.
 */
declare const CastTable: React$1.ForwardRefExoticComponent<CastTableProps & React$1.RefAttributes<HTMLDivElement>>;

interface CatalogCardProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
    /** The logo left of the title — a `BrandMark` at `lg`, usually. */
    media?: React$1.ReactNode;
    title: React$1.ReactNode;
    /** What it does, in a sentence, under the logo at the card's full width; clamped to two lines. */
    description?: React$1.ReactNode;
    /** One line under the title, beside the logo; its parts are joined with " · ". */
    meta?: React$1.ReactNode[];
}
/**
 * One choice in a catalog grid — a connector to connect, a plugin to add. The
 * whole card is one button; a + shows on hover and focus to say that picking
 * it adds one. Lay cards out in a grid; each takes the width it is given.
 */
declare const CatalogCard: React$1.ForwardRefExoticComponent<CatalogCardProps & React$1.RefAttributes<HTMLButtonElement>>;

interface CatalogItemProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** The logo or icon on the left — a `BrandMark`, usually. Omit on a `sm` row. */
    media?: React$1.ReactNode;
    title: React$1.ReactNode;
    /** Right after the title — a `StatusDot`, a verified mark. */
    titleMark?: React$1.ReactNode;
    /** One line under the title; its parts are joined with " · ". */
    meta?: React$1.ReactNode[];
    /** The primary action, before the menu — a `Connect` button. */
    action?: React$1.ReactNode;
    /** The ⋯ at the end — an `OverflowMenu`. */
    menu?: React$1.ReactNode;
    /** The row opens what it names. The title becomes the button; `action` and `menu` stay clickable on their own. */
    onOpen?: () => void;
    /** `md` is a list row; `sm` a denser row, nested under another or in a narrow panel. */
    size?: "md" | "sm";
}
/**
 * One thing in a catalog list — a connection, a connector, a skill, a plugin:
 * its mark, its name, one line about it, and what can be done to it.
 *
 * With `onOpen`, the whole row opens it: the title is a real button whose hit
 * area covers the row, and the action and menu sit above it, so nothing is
 * nested inside a button and each control keeps its own name.
 */
declare function CatalogItem({ media, title, titleMark, meta, action, menu, onOpen, size, className, ...props }: CatalogItemProps): React$1.JSX.Element;

interface CaveatNoteProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** The kind of caveat, one word — `indicative`, `association`, `simulation`. */
    label: React$1.ReactNode;
    /** What was excluded, imputed or assumed, and how far to trust the figure. */
    children?: React$1.ReactNode;
    /**
     * `warning` (the default) qualifies the figure. `info` says what was filled
     * in rather than measured; `destructive` says the data itself is wrong or late.
     */
    tone?: "warning" | "info" | "destructive";
    /** A link after the text, to what the caveat is about — `Show the 4 stores`. */
    action?: React$1.ReactNode;
    onAction?: () => void;
}
/**
 * How far to trust the figure above it.
 *
 * What was excluded, imputed or assumed, said beside the answer rather than
 * in a footnote, and labelled with its kind so a reader scanning several
 * answers can tell an association from a simulation at a glance. Tinted, not
 * bordered: it qualifies the answer, it is not an error.
 */
declare const CaveatNote: React$1.ForwardRefExoticComponent<CaveatNoteProps & React$1.RefAttributes<HTMLDivElement>>;

interface ChatSessionProps {
    /** The message list — typically `<ChatSessionMessage />` nodes. */
    children?: React$1.ReactNode;
    /** Fixed content below the scroll area (typically a `<ChatSessionComposer />`). */
    footer?: React$1.ReactNode;
    /** Rendered inside the scroll area when there are no messages. */
    emptyState?: React$1.ReactNode;
    /** Bump to force a jump to the latest message — e.g. when a new turn is
     *  appended. In-place growth (a reply resolving from "Thinking…" to its full
     *  body) is followed automatically and needs no key change. */
    autoScrollKey?: React$1.Key | null;
    /** How close to the bottom (px) still counts as "following". Scroll further up
     *  than this and new content stops yanking the view down. Defaults to 80. */
    followThreshold?: number;
    className?: string;
    /** Classes for the inner message column (padding, gap overrides). */
    bodyClassName?: string;
}
/**
 * The chat thread view: a scrollable stack of messages that sticks to the
 * latest, plus a fixed `footer` (the composer). Fills its parent's height, so
 * drop it into any sized container — panel chrome (header, breadcrumb, close)
 * is a separate concern the host provides.
 *
 * Auto-follow keeps the newest reply in view even as it grows in place (a
 * ResizeObserver watches the message column), but only while the user is already
 * near the bottom — scroll up to read history and the view stays put. Layout and
 * scroll behaviour only; it owns no session state.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSession({ children, footer, emptyState, autoScrollKey, followThreshold, className, bodyClassName, }: ChatSessionProps): React$1.JSX.Element;

type ChatSessionMessageRole = "user" | "assistant";
/**
 * Lifecycle of an assistant message. `running` shows the bouncing dots,
 * `stopped` renders a muted italic note (user-aborted), `error` tints the body
 * with the destructive colour. `idle` is a settled reply.
 */
type ChatSessionMessageStatus = "idle" | "running" | "error" | "stopped";
interface ChatSessionMessageProps {
    /** "user" renders a right-aligned bubble; "assistant" a left-aligned block. */
    role: ChatSessionMessageRole;
    /** Message body. Plain text wraps and preserves newlines; nodes render as-is. */
    children?: React$1.ReactNode;
    /** Assistant lifecycle — ignored for user messages. Defaults to "idle". */
    status?: ChatSessionMessageStatus;
    /** Leading icon slot — e.g. a canvas-operation glyph on a user bubble, or an
     *  avatar on an assistant reply. Icon-agnostic: pass your own node. */
    icon?: React$1.ReactNode;
    /** Meta line under the body — e.g. "Cypher · 50 rows · 12ms". */
    meta?: React$1.ReactNode;
    /** Action row, typically a `<ChatSessionMessageOptions />`. Assistant only by
     *  convention; rendered between the body and the meta line. */
    actions?: React$1.ReactNode;
    /** Extra content below the meta line — a query disclosure, a result block, etc. */
    footer?: React$1.ReactNode;
    className?: string;
}
/**
 * A single turn in a {@link ChatSession}. User turns are right-aligned bubbles;
 * assistant turns are left-aligned blocks that can carry a meta line, an action
 * row ({@link ChatSessionMessageOptions}), and arbitrary footer content
 * (query disclosure, result preview, …).
 *
 * Presentational only — no data fetching or state — so it composes over any
 * backend.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionMessage({ role, children, status, icon, meta, actions, footer, className, }: ChatSessionMessageProps): React$1.JSX.Element;

/**
 * A single action in a message's option row. The library is icon-agnostic — pass
 * your own icon node (e.g. `<RotateCw className="w-3 h-3" />`), so no icon
 * dependency is baked into `@invana/ui`.
 */
interface ChatSessionMessageAction {
    /** Icon node rendered inside the button. */
    icon: React$1.ReactNode;
    /** Accessible label, also used as the hover tooltip. */
    label: string;
    onClick?: () => void;
    /** Highlight the button — e.g. an active 👍/👎 vote. */
    active?: boolean;
    /** Extra classes when `active` (or always), for custom accents like green/red votes. */
    activeClassName?: string;
    /** Which group the action sits in: "start" (left) or "end" (right). Defaults to "start". */
    align?: "start" | "end";
    disabled?: boolean;
    className?: string;
}
interface ChatSessionMessageOptionsProps {
    /** Actions rendered as icon buttons, grouped by their `align`. */
    actions: ChatSessionMessageAction[];
    className?: string;
}
/**
 * The action toolbar shown under an assistant message — re-run, view query,
 * copy, context, and 👍/👎 in the reference design. Start-aligned actions sit on
 * the left; end-aligned actions (typically feedback votes) float to the right.
 *
 * Purely presentational and icon-agnostic: you supply the icons and handlers, so
 * it slots into any backend.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionMessageOptions({ actions, className, }: ChatSessionMessageOptionsProps): React$1.JSX.Element;

interface ChatSessionComposerProps {
    /** Controlled input value. */
    value: string;
    onChange: (value: string) => void;
    /** Fired on the send button and on Enter (Shift+Enter inserts a newline). */
    onSend: () => void;
    /** Fired on the stop button, shown in place of send while `isRunning`. */
    onStop?: () => void;
    /** Swaps send → stop and keeps Enter from re-submitting mid-run. */
    isRunning?: boolean;
    /** Disables the textarea and send button. */
    disabled?: boolean;
    placeholder?: string;
    /** The text box's accessible name — `Ask the assistant`. @default "Message" */
    textareaLabel?: string;
    /** Left-aligned toolbar slot — mode/model selects, etc. Grows to fill and truncates. */
    toolbarStart?: React$1.ReactNode;
    /** Toolbar slot between the start controls and the send button — timeout, attach, … */
    toolbarEnd?: React$1.ReactNode;
    /** Chips row above the input (attachments). Border-separated when present. */
    attachments?: React$1.ReactNode;
    /** Send button icon — icon-agnostic, pass your own (e.g. `<ArrowUp />`). */
    sendIcon?: React$1.ReactNode;
    /** Stop button icon, shown while running (e.g. `<Square />`). */
    stopIcon?: React$1.ReactNode;
    /** Override the send button's disabled state. Defaults to disabled when the
     *  input is empty (or the composer is `disabled`). */
    sendDisabled?: boolean;
    className?: string;
    textareaClassName?: string;
}
/**
 * The chat-style bottom bar: a bordered card with a growable textarea on top and
 * a toolbar (start slot / end slot / send-or-stop) underneath. Enter submits,
 * Shift+Enter inserts a newline.
 *
 * Deliberately dependency-free — no query-language editor or provider selects
 * are baked in. Drop your own controls into `toolbarStart` / `toolbarEnd` (and
 * a QL editor into a custom layout if you need one).
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionComposer({ value, onChange, onSend, onStop, isRunning, disabled, placeholder, textareaLabel, toolbarStart, toolbarEnd, attachments, sendIcon, stopIcon, sendDisabled, className, textareaClassName, }: ChatSessionComposerProps): React$1.JSX.Element;

/**
 * Shared gutter column for the console-style transcript. Every leading glyph —
 * status dot, prompt caret, spinner — occupies this fixed-width column so all
 * body text starts on one left edge ({@link ChatSessionPromptRow},
 * {@link ChatSessionProgressLine} and this row all use it).
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const chatSessionGutterClass = "w-3.5 shrink-0 flex justify-center";
/**
 * Semantic state of an activity row, mapped to the status tokens from
 * `@invana/styling`. `pending` renders a hollow dot (queued / not started).
 */
type ChatSessionActivityStatus = "default" | "info" | "success" | "warning" | "error" | "pending";
interface ChatSessionActivityRowProps {
    /** Colors the gutter marker; `warning`/`error` also tint the body text. */
    status?: ChatSessionActivityStatus;
    /** Replaces the status dot with a custom gutter node (e.g. a spinner). */
    marker?: React$1.ReactNode;
    /** Row body. Plain text wraps and preserves newlines; nodes render as-is. */
    children?: React$1.ReactNode;
    /** Action row, typically a `<ChatSessionMessageOptions />`. */
    actions?: React$1.ReactNode;
    /** Meta line under the body — e.g. "Cypher · 50 rows · 12ms". */
    meta?: React$1.ReactNode;
    /** Extra content below — sub-lines, a `<ChatSessionDisclosure />`, results. */
    footer?: React$1.ReactNode;
    className?: string;
}
/**
 * One event in a console-style transcript: a status-colored dot in the shared
 * gutter and a left-aligned body. Assistant text, tool calls, spawned agents,
 * and errors all render as activity rows — one visual grammar for everything
 * the system does. Nest `<ChatSessionActivitySubLine />` in `footer` for the
 * elbow-prefixed detail lines, and drop `<ChatSessionMessageOptions />` into
 * `actions` for the re-run / view-query / copy / vote toolbar.
 *
 * Presentational only — no data fetching or state.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionActivityRow({ status, marker, children, actions, meta, footer, className, }: ChatSessionActivityRowProps): React$1.JSX.Element;
interface ChatSessionActivitySubLineProps {
    /** Elbow glyph in front of the line. Defaults to "└". */
    elbow?: React$1.ReactNode;
    children?: React$1.ReactNode;
    className?: string;
}
/**
 * An indented detail line under an activity row — "└ Backgrounded agent
 * (↓ to manage)", an interruption note, a one-line result. Render inside the
 * row's `footer` (or directly after the body in `children`).
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionActivitySubLine({ elbow, children, className, }: ChatSessionActivitySubLineProps): React$1.JSX.Element;

interface ChatSessionPromptRowProps {
    /** The echoed user input. Plain text wraps and preserves newlines. */
    children?: React$1.ReactNode;
    /** Gutter glyph. Defaults to "❯". */
    caret?: React$1.ReactNode;
    /** Right-aligned meta — a timestamp, an attachment count. */
    meta?: React$1.ReactNode;
    className?: string;
}
/**
 * The user's turn in a console-style transcript: a full-bleed highlighted band
 * with the caret in the shared gutter, so the echoed text sits on exactly the
 * same left edge as the {@link ChatSessionActivityRow} bodies below it.
 *
 * Full bleed assumes the default `ChatSession` body padding (`p-3`) — the
 * negative margins here cancel it. If you override `bodyClassName` with a
 * different horizontal padding, pass matching `-mx-*`/`px-*` via `className`.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionPromptRow({ children, caret, meta, className, }: ChatSessionPromptRowProps): React$1.JSX.Element;

interface ChatSessionProgressLineProps {
    /** What's happening — "Waiting for 1 background agent to finish". */
    children?: React$1.ReactNode;
    /** Custom spinner node in the gutter; defaults to a CSS ring spinner. */
    spinner?: React$1.ReactNode;
    /** Right-aligned elapsed/progress readout — "29s", "12k tokens". */
    elapsed?: React$1.ReactNode;
    className?: string;
}
/**
 * A transient "work in flight" line in the transcript — spinner in the shared
 * gutter, label, and an optional right-aligned elapsed readout. Replace it with
 * a settled {@link ChatSessionActivityRow} when the run finishes.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionProgressLine({ children, spinner, elapsed, className, }: ChatSessionProgressLineProps): React$1.JSX.Element;

interface ChatSessionDisclosureProps {
    /** Header label — "cypher", "result", "context". */
    label: React$1.ReactNode;
    /** Right-aligned header meta — "50 rows · 12ms". */
    meta?: React$1.ReactNode;
    /** Disclosed content. Wrapped in an `overflow-x-auto` container. */
    children?: React$1.ReactNode;
    /** Controlled open state. Omit for uncontrolled (see `defaultOpen`). */
    open?: boolean;
    /** Uncontrolled initial state. Defaults to closed. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /**
     * `card` (default) is a bordered block under an activity row. `inline` is a
     * bare line inside an answer — `▸ method` with its meta at the right in mono —
     * that opens onto a preformatted code block when its content is text, or onto
     * the content as given — code, the facts under it, a list of steps — when not.
     */
    variant?: "card" | "inline";
    /** Custom chevron node; the default "▸" rotates when open. */
    chevron?: React$1.ReactNode;
    className?: string;
    /** Classes for the content area — e.g. `font-mono` for a query block. */
    contentClassName?: string;
}
/**
 * A collapsible detail block under an activity row — the expanded state of
 * "View query": generated Cypher, a result preview, gathered context. Renders
 * as a bordered card with a click-to-toggle header (label + meta) and an
 * `overflow-x-auto` body, matching the transcript's nested-detail grammar.
 *
 * Controlled (`open` + `onOpenChange`) or uncontrolled (`defaultOpen`).
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionDisclosure({ label, meta, children, open, defaultOpen, onOpenChange, variant, chevron, className, contentClassName, }: ChatSessionDisclosureProps): React$1.JSX.Element;
/**
 * The code an inline disclosure opens onto, when it opens onto more than code:
 * a query, a formula, a model. `<strong>` inside marks its keywords.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionDisclosureCode({ className, ...props }: React$1.HTMLAttributes<HTMLPreElement>): React$1.JSX.Element;
interface ChatSessionDisclosureStepsProps extends React$1.OlHTMLAttributes<HTMLOListElement> {
    /** Each step in the order it ran, with its count or time at the right. */
    steps: {
        label: React$1.ReactNode;
        detail?: React$1.ReactNode;
    }[];
}
/**
 * A method of several steps, numbered in the order they ran.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionDisclosureSteps({ steps, className, ...props }: ChatSessionDisclosureStepsProps): React$1.JSX.Element;

/**
 * Lifecycle of a background task / session. Mapped to the status tokens from
 * `@invana/styling`: `running` pulses the primary dot, `needs-input` is the
 * warning color, `queued` renders hollow.
 */
type ChatSessionTaskStatus = "running" | "needs-input" | "success" | "error" | "queued";
interface ChatSessionTaskRowProps {
    /** Colors the leading dot. */
    status?: ChatSessionTaskStatus;
    /** Replaces the status dot — e.g. a spinner node for a running task. */
    indicator?: React$1.ReactNode;
    /** Task/agent name, kept bold and never truncated. */
    name: React$1.ReactNode;
    /** One-line summary; truncates with ellipsis. */
    description?: React$1.ReactNode;
    /** Right-aligned meta — "2s · ↑ 18.4k tokens", "38d". */
    meta?: React$1.ReactNode;
    /** Makes the row an interactive button (hover surface, focus ring). */
    onClick?: () => void;
    className?: string;
}
/**
 * One background task / agent / session: status dot, bold name, truncating
 * description, right-aligned meta. Used both in the pinned strip under a
 * transcript and in the grouped task board ({@link ChatSessionTaskGroup}).
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionTaskRow({ status, indicator, name, description, meta, onClick, className, }: ChatSessionTaskRowProps): React$1.JSX.Element;
interface ChatSessionTaskGroupProps {
    /** Section heading — "Needs input", "Completed", "Running". */
    heading?: React$1.ReactNode;
    /** The rows — typically `<ChatSessionTaskRow />` nodes. */
    children?: React$1.ReactNode;
    className?: string;
}
/**
 * A titled section of task rows — the "Needs input" / "Completed" groups of a
 * session board.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionTaskGroup({ heading, children, className, }: ChatSessionTaskGroupProps): React$1.JSX.Element;

interface ChatSessionStatusBarProps {
    /** Left-aligned items — mode indicator, view switch. Grows and truncates. */
    start?: React$1.ReactNode;
    /** Right-aligned items — agent count, shortcut hints. */
    end?: React$1.ReactNode;
    className?: string;
}
/**
 * The slim bar under a chat session's composer — mode indicator, view
 * switches, agent counts, keyboard hints. Two slots, muted by default; put
 * interactive elements (buttons, toggles) straight into the slots.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionStatusBar({ start, end, className, }: ChatSessionStatusBarProps): React$1.JSX.Element;

interface ChatSessionContextChipProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** A small icon for what is bound — a node, a dataset, a task. */
    icon?: React$1.ReactNode;
    /** What the question will be about — `Asking about obs_20260908_bpcl_01`. */
    children?: React$1.ReactNode;
    /** Unbinds it. Omit to make the binding fixed. */
    onDismiss?: () => void;
    dismissLabel?: string;
}
/**
 * What the next question is about, shown above the composer.
 *
 * Selecting something on a canvas binds it here, so the thing you are looking
 * at is the thing you are asking about — that is the whole point of the chip.
 * It fills `ChatSessionComposer`'s `attachments` slot rather than living inside
 * the composer, because what is bound is the surface's business, not the
 * composer's.
 *
 * It states the binding in words. A highlight on the canvas alone would leave
 * the reader guessing what scope their question has.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionContextChip({ icon, onDismiss, dismissLabel, className, children, ...props }: ChatSessionContextChipProps): React$1.JSX.Element;

/**
 * The cursor at the end of text that is still being written. A block, not a
 * bar: it reads as the place the next word lands.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare function ChatSessionCaret({ className, ...props }: React$1.HTMLAttributes<HTMLSpanElement>): React$1.JSX.Element;

interface CheckResultProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children" | "title"> {
    /** Whether the source answered, or the check is still out. */
    status: "checking" | "ok" | "failed";
    /** The first line. Defaults: "Checking…", "Connected", "Could not connect". */
    title?: React$1.ReactNode;
    /** Facts about an answer, already formatted — the version, the latency, when; joined with " · ". */
    details?: React$1.ReactNode[];
    /** Why it failed, and what to try. */
    error?: React$1.ReactNode;
    /** An action beside it — Check again. */
    action?: React$1.ReactNode;
}
/**
 * The outcome of asking a source whether it answers: a connection's Test or
 * Check, a health probe. A failure says why. It is announced politely, so a
 * screen reader hears the result once it arrives.
 */
declare function CheckResult({ status, title, details, error, action, className, ...props }: CheckResultProps): React$1.JSX.Element;

interface CitationRowProps extends Omit<React$1.HTMLAttributes<HTMLLIElement>, "children"> {
    /** What kind of record this is — `Article`, `Bar`, `Event`. */
    kind?: React$1.ReactNode;
    /**
     * The number an answer cites it by — `1` renders as `[1]`. Numbered rows are
     * how an answer's markers are resolved, so the number leads the row.
     */
    marker?: React$1.ReactNode;
    /** The record itself, in the words it was stored with. */
    children?: React$1.ReactNode;
    /** Where it came from — the dataset, the publisher, the timestamp. */
    source?: React$1.ReactNode;
    /** How many records it contributed — `3,406`, `5 days`. Mono, at the right. */
    count?: React$1.ReactNode;
    /** A second line under the record — what kind of source it is and how fresh: `table · loaded 28 Sep`. */
    detail?: React$1.ReactNode;
    /** The row the reader is on — the one a lit marker in the prose points to. */
    active?: boolean;
}
interface CitationListProps extends React$1.HTMLAttributes<HTMLUListElement> {
    children?: React$1.ReactNode;
    /**
     * A line under the sources. `warning` when it says the answer rests on no
     * records — which is said out loud, never left for the zeros to imply.
     */
    note?: React$1.ReactNode;
    noteTone?: "muted" | "warning";
}
/**
 * The records an answer rests on.
 *
 * Every claim in this system is traceable to records, and this is where that
 * trace is read. A row names the **kind** first because that is what tells the
 * reader whether the claim is grounded in the right sort of evidence — a
 * recommendation citing three Articles and no Bar is a different thing from one
 * citing both.
 *
 * `source` is not optional in spirit: a citation you cannot locate is not a
 * citation. An absent one should mean the record has no source, not that the
 * caller could not be bothered.
 */
declare const CitationList: React$1.ForwardRefExoticComponent<CitationListProps & React$1.RefAttributes<HTMLUListElement>>;
declare const CitationRow: React$1.ForwardRefExoticComponent<CitationRowProps & React$1.RefAttributes<HTMLLIElement>>;

interface ClampedTextProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** How many lines survive before the fold. Three is the panel default. */
    lines?: number;
    moreLabel?: string;
    lessLabel?: string;
    children?: React$1.ReactNode;
}
/**
 * Prose that shows its first few lines and offers the rest.
 *
 * A project's purpose, an agent's instructions, a dataset's note: text whose
 * *first sentence* is what a panel is for, and whose full length would push the
 * list under it off the screen. It clamps to `lines`, and reveals the rest in
 * place — never in a tooltip or a dialog, because the reader is already looking
 * at the right place.
 *
 * **The toggle only exists when there is something behind it.** The clamp is
 * measured, not guessed from a character count: a three-line paragraph in a
 * wide panel is one line in a wider one, and a `Show more` that reveals nothing
 * teaches the reader to stop pressing it. Re-measured on resize for the same
 * reason.
 */
declare const ClampedText: React$1.ForwardRefExoticComponent<ClampedTextProps & React$1.RefAttributes<HTMLDivElement>>;

interface ClarifyOption {
    /** Stable id handed back to `onSelect`. */
    value: string;
    /** The choice, in the user's terms — `Theme velocity, 5 sessions`. */
    label: React$1.ReactNode;
    /** What picking it means, under the label — `Flights in and out, counted once each.` */
    description?: React$1.ReactNode;
    /**
     * Where the choice comes from in the model — `Theme.velocity_5d · 14 themes`.
     *
     * This is what makes the question answerable rather than a guess: the reader
     * can see that each option is a measure the graph actually holds.
     */
    detail?: React$1.ReactNode;
    disabled?: boolean;
}
/**
 * Where the ask is in its life. `pending` waits on the reader; the rest are
 * settled and read-only. Open: a surface may name its own.
 */
type ClarifyState = "pending" | "answered" | "skipped" | "superseded" | "expired" | (string & {});
/** One ask of several in one card — the same fields a single ask takes. */
interface ClarifyQuestion {
    /** The question. One sentence. */
    question?: React$1.ReactNode;
    options?: ClarifyOption[];
    /** The picked option's value. */
    value?: string;
    /** What was typed instead of picking — drawn as the chosen row when it matches no option. */
    answer?: React$1.ReactNode;
}
interface ClarifyCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onSelect"> {
    /** @default "pending" */
    state?: ClarifyState;
    /**
     * `card` is a boxed panel with a header bar — a playbook, a form. `inline`
     * reads as part of a conversation: no box, a title line, the options as
     * light rows, the ones not taken dimmed once settled.
     * @default "card"
     */
    variant?: "card" | "inline";
    /** The header's word while the ask waits — `confirm` for a yes-or-no. @default "question" */
    kind?: React$1.ReactNode;
    /** Which step asked — `understand`. */
    step?: React$1.ReactNode;
    /** How long it has been waiting — `parked 14 min`. */
    waiting?: React$1.ReactNode;
    /** When it settled — `just now`, `2 min ago`. At the header's right, after `waiting`. */
    time?: React$1.ReactNode;
    /** The question. One sentence. */
    question?: React$1.ReactNode;
    /** The choices, as one Questionnaire item. Ignored when `children` is given. */
    options?: ClarifyOption[];
    value?: string;
    /** What was typed instead of picking — drawn as the chosen row when it matches no option. */
    answer?: React$1.ReactNode;
    /**
     * Several asks in one card, in the order they were asked. Takes the place of
     * `question` · `options` · `value` · `answer`.
     */
    questions?: ClarifyQuestion[];
    /** A pick. `index` is the ask's position in `questions` — `0` for a single ask. */
    onSelect?: (value: string, index: number) => void;
    /**
     * Answering in words: a last row under the options while the ask waits.
     * Leave it out where there is nowhere to type.
     */
    onTypeInstead?: () => void;
    /** @default "Something else — let me type", or "Type your answer" with no options */
    typeInsteadLabel?: React$1.ReactNode;
    /**
     * Settled, the card folds to its title line — `Answered · Most routes` —
     * and opens to the question and the options it was asked with.
     */
    collapsible?: boolean;
    /** Open on first render. @default true while pending, false once settled */
    defaultOpen?: boolean;
    /**
     * Any other control, in place of `options` — a `Questionnaire` of several
     * steps, a form, a summary of the answers.
     */
    children?: React$1.ReactNode;
    /** Why these options and not others, or where a default came from. */
    footnote?: React$1.ReactNode;
    /** The confirm control. */
    actions?: React$1.ReactNode;
    /** Which edge the actions sit on. @default "start" */
    actionsAlign?: "start" | "end";
}
interface ClarifyFootnoteProps extends React$1.HTMLAttributes<HTMLParagraphElement> {
    children?: React$1.ReactNode;
}
/** The line under an ask: why these options, or where a default came from. *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const ClarifyFootnote: React$1.ForwardRefExoticComponent<ClarifyFootnoteProps & React$1.RefAttributes<HTMLParagraphElement>>;
interface ClarifyActionsProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** Which edge the actions sit on. @default "start" */
    align?: "start" | "end";
    children?: React$1.ReactNode;
}
/** The row of controls that answers, skips or changes an ask. *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const ClarifyActions: React$1.ForwardRefExoticComponent<ClarifyActionsProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * The run stopped and asked, rather than guessing.
 *
 * A thinking that cannot tell which of two measures was meant parks and asks —
 * parked, not failed. Answering resumes *that* thinking rather than starting a
 * new one, which is why this renders inline in the thread and not as a modal:
 * the question belongs to the run above it.
 *
 * **Options are declared, never generated.** Each one names a measure the model
 * holds, which is why `detail` exists and why `footnote` is worth saying out
 * loud. A card that offered invented options would undo the grounding the rest
 * of the system is built on.
 *
 * **One card through the ask's whole life.** `pending` offers the choice; once
 * `answered`, `skipped`, `superseded` or `expired` the header says so and the
 * body is read-only. The body is `options` for a choice, or any control passed
 * as `children` — a `Questionnaire` of several steps (with its progress and
 * Skip / Next), a form, or the answers of a finished multi-step ask.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const ClarifyCard: React$1.ForwardRefExoticComponent<ClarifyCardProps & React$1.RefAttributes<HTMLDivElement>>;

/** A kind of thing that goes with the one being deleted: what the engine says it owns. */
interface ConfirmDeleteGoesWith {
    kind: React$1.ReactNode;
    count: React$1.ReactNode;
    /** A few names, already joined: `Routes by country · Hubs · +10`. */
    names?: React$1.ReactNode;
}
/** A separate thing that uses the one being deleted, so it cannot go yet. */
interface ConfirmDeleteBlocker {
    key: string;
    name: React$1.ReactNode;
    kind: React$1.ReactNode;
    /** Where to let it go: a link, or a handler when the app routes itself. */
    href?: string;
    onSelect?: () => void;
    /** What the link says: `Remove AirRoutes from it`. */
    fix?: React$1.ReactNode;
}
interface ConfirmDeleteProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** `Delete Graph airways?` */
    title: React$1.ReactNode;
    /** A string is the muted line; any other node, such as an alert, is drawn in a block, not a paragraph. */
    description?: React$1.ReactNode;
    /** What it owns and takes with it, as the engine counted it. The kit never counts. */
    goesWith?: ConfirmDeleteGoesWith[];
    /** What uses it. Any entry blocks the delete and says why. */
    blockedBy?: ConfirmDeleteBlocker[];
    /** What stays: `The data in the database is not touched.` */
    keep?: React$1.ReactNode;
    /**
     * The name to type before Delete turns on — the strongest level, for a Graph,
     * a model or a connection. Absent: a plain confirm.
     */
    confirmName?: string;
    /** The one line level: no tables, no name, a smaller dialog. For a panel, a story, a type in a draft. */
    light?: boolean;
    /** The warning line. Default: `This can’t be undone.` */
    undoNote?: React$1.ReactNode;
    /**
     * Why Delete is off while something blocks it, beside the buttons: `Delete turns on when no board reads it.`
     * Default: `Delete turns on when nothing uses it.`
     */
    blockedNote?: React$1.ReactNode;
    /** The Delete button. Default `Delete`. */
    label?: React$1.ReactNode;
    /** The call is in flight: Delete is off and says so. */
    pending?: boolean;
    /**
     * The engine's `detail` when the delete was refused or failed; the dialog stays open. A string is drawn
     * as the red line; any other node, such as an alert block with its fix, is drawn as it is.
     */
    error?: React$1.ReactNode;
    /**
     * Runs the delete. The dialog does not close itself: a refused or failed call
     * must stay in front of the person, so the caller closes it on success.
     */
    onConfirm: () => void | Promise<void>;
}
/**
 * The one confirmation for every delete.
 *
 * It composes `AlertDialog` and adds what a delete needs and a plain alert does
 * not: what goes with the thing, what blocks it, a name to type, and a Delete
 * that stays off — with its reason beside it — until nothing blocks and the
 * name matches. The engine answers `goes_with` and `blocked_by`; this only
 * draws them.
 *
 * Delete is a plain `Button`, not `AlertDialogAction`, because the action
 * closes the dialog on click and a refused delete (a 409) must stay open.
 */
declare const ConfirmDelete: React$1.FC<ConfirmDeleteProps>;
interface ConfirmDeleteInlineProps extends Omit<ConfirmDeleteProps, "open" | "onOpenChange"> {
    /** Cancel: the caller puts back what the confirmation replaced. */
    onCancel: () => void;
    className?: string;
}
/**
 * The same confirmation, drawn in place instead of as a dialog: for a delete
 * that lives inside another dialog, which never opens a dialog over itself.
 * The caller swaps it in where the Delete button was and swaps it back on
 * Cancel; it is a labelled region, not an `alertdialog`.
 */
declare const ConfirmDeleteInline: React$1.FC<ConfirmDeleteInlineProps>;

interface ContextBarProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /**
     * What this surface is showing — usually tabs, or a tab-shaped set of views.
     * Sits first because it is the only thing here that changes what you see.
     */
    children?: React$1.ReactNode;
    /**
     * Counts and states about the current view — `1 running`, `2 in review`.
     * Facts, never controls: nothing here should be clickable.
     */
    counters?: React$1.ReactNode;
    /** The keyboard route out — `⌘↵ accept`, `⌘N new task`. */
    hint?: React$1.ReactNode;
}
/**
 * The `sm` bar between a panel and the status bar — a control's height, so
 * it lines up with the controls it sits beside.
 *
 * It answers "where am I, and what is true right now" — the view switch, the
 * counts that matter for the work in front of you, and the shortcut that
 * finishes it.
 *
 * Distinct from `AppStatusBar` below it: this describes the *surface* you are
 * on and changes as you move around; the status bar describes the *session* and
 * barely changes at all. Two bars because they answer different questions —
 * merging them would make a stable line flicker with navigation.
 */
declare const ContextBar: React$1.ForwardRefExoticComponent<ContextBarProps & React$1.RefAttributes<HTMLDivElement>>;

interface DiagnosisCardProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** Where it broke and how — `execute · connection_refused`. Shown in mono. */
    code: React$1.ReactNode;
    /** One sentence a person can act on. Not a stack trace. */
    children?: React$1.ReactNode;
    /** The query, command or request that was attempted. Mono, wraps. */
    attempted?: React$1.ReactNode;
    /** What it ran against, and how hard — `bolt://…:7687 · 2 attempts · 4.1s`. */
    target?: React$1.ReactNode;
    /** `Open the trace`, `Retry`. */
    actions?: React$1.ReactNode;
}
/**
 * Something broke, and it is named.
 *
 * One of the four run outcomes, and its own component (DS8) — a failure must
 * never be one prop away from an answer.
 *
 * Built from evidence: what was tried, against what, how many times. It carries
 * its next step, and nothing partial is dressed up as a result — which is why
 * there is no slot here for "the rows we did get".
 */
declare const DiagnosisCard: React$1.ForwardRefExoticComponent<DiagnosisCardProps & React$1.RefAttributes<HTMLDivElement>>;

type KnownDiffOp = "add" | "remove" | "change";
/**
 * The values the kit draws specially — **suggestions, not a limit.** Anything
 * else renders with the neutral token and its own name.
 */
type DiffOp = KnownDiffOp | (string & {});
interface DiffRowProps extends Omit<React$1.HTMLAttributes<HTMLLIElement>, "children"> {
    op?: DiffOp;
    /**
     * What kind of thing changed — `node`, `edge`, `property`. Before the text
     * in a plain row; after it, in mono, in a row with a `chip`, `description` or acts.
     */
    kind?: React$1.ReactNode;
    /**
     * How the op is marked. `sign` (default) is the bare sign in the op's tone.
     * `chip` is the sign in a tinted square, for a change made but not yet
     * saved: amber for what is new or altered, muted for what goes — and the
     * edit sign is ✎.
     */
    marker?: "sign" | "chip";
    /** A second, muted line under the row — `New airport · Doha`, `Deleted with MUC`. */
    description?: React$1.ReactNode;
    /** Draws the row as the one picked — the change shown on the board. */
    selected?: boolean;
    /** Makes the row's body a button: clicking the sign, text or description runs it. */
    onActivate?: () => void;
    /** The body button's tooltip, when `onActivate` is set. */
    activateTitle?: string;
    /** Trailing acts — a revert, a menu — kept outside the body button. */
    actions?: React$1.ReactNode;
    children?: React$1.ReactNode;
}
interface DiffListProps extends React$1.HTMLAttributes<HTMLUListElement> {
    children?: React$1.ReactNode;
}
/**
 * What a change would do, before it is committed.
 *
 * Staged model edits, a schedule's firing diff against the previous run, a
 * proposal's additions. It is a *preview*, which is why the sign is spelled out
 * per row rather than implied by colour alone — a reader who cannot separate
 * red from green still has to be able to tell an addition from a removal before
 * approving it.
 */
declare const DiffList: React$1.ForwardRefExoticComponent<DiffListProps & React$1.RefAttributes<HTMLUListElement>>;
declare const DiffRow: React$1.ForwardRefExoticComponent<DiffRowProps & React$1.RefAttributes<HTMLLIElement>>;

/**
 * How an answer's records are rendered. A kind is a *body inside* the emission
 * card, never a block of its own (DS9) — so this names the body, it does not
 * pick a different container.
 *
 * Open: the names below are the common ones, and an assistant answer labels
 * its card in the grammar's own words — `ranked`, `scenario`, `model check`.
 */
type EmissionKind = "metric" | "table" | "chart" | "subgraph" | "prose" | "empty" | "html" | (string & {});
interface EmissionHeaderProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    kind: EmissionKind;
    /** What the card shows, in words — `Apex Components, weekly lead time`. */
    title?: React$1.ReactNode;
    /** The projection template that rendered it — `table-compact@3`. Shown in mono. */
    template?: React$1.ReactNode;
    /**
     * What the answer is grounded in — `cite · 214 records`.
     *
     * Absent means *not applicable*, not *none*: an emission with nothing to cite
     * says so with `0 records`. A missing strip must never read as an uncited
     * claim.
     */
    citation?: React$1.ReactNode;
    /** A short state word — `in use`, `switched`. */
    note?: React$1.ReactNode;
    /** Trailing controls, usually the template switcher. */
    actions?: React$1.ReactNode;
}
interface EmissionCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title">, Omit<EmissionHeaderProps, keyof React$1.HTMLAttributes<HTMLDivElement>> {
    title?: React$1.ReactNode;
    /** Set false to render the body alone, where a surface supplies its own header. */
    showHeader?: boolean;
    children?: React$1.ReactNode;
}
/**
 * The strip that says what an emission is and what it is grounded in.
 *
 * One component wherever an emission appears — the assistant thread, a task
 * result, a scheduled answer (DS7). It is exported on its own so a surface that
 * already owns its container can still show the same header rather than
 * inventing a second one that drifts.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const EmissionHeader: React$1.ForwardRefExoticComponent<EmissionHeaderProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * One rendered piece of an answer.
 *
 * Every emission renders through this card, whatever its kind (DS9): a metric,
 * a table, a chart, a subgraph, cited prose, an empty result. That is what makes
 * an answer scannable — the reader learns one shape and then only reads the
 * body.
 *
 * The card takes a **kind, a template name and children** — never a domain
 * object (DS6). It does not know what an Observation is, and it does not fetch,
 * re-render or re-query anything; switching templates is the caller's job,
 * handed in through `actions`.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const EmissionCard: React$1.ForwardRefExoticComponent<EmissionCardProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * The card's body: its blocks in one padded column, each a step apart.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const EmissionBody: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
/**
 * The `prose` body's citation marker — the superscript that ties a clause to
 * the records behind it. Set `data-active` while its source is the one in view.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const CitationMarker: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLElement> & React$1.RefAttributes<HTMLElement>>;

interface EmptyStateProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** An icon or illustration. Sized by the caller. */
    icon?: React$1.ReactNode;
    /** What is not here — `Nothing loaded yet`. States the fact, not an apology. */
    title: React$1.ReactNode;
    /** The path out of it, in order. */
    description?: React$1.ReactNode;
    /** Live actions the user can take now. */
    actions?: React$1.ReactNode;
    /** What is not available yet, and what unlocks it. See `EmptyStateLock`. */
    locks?: React$1.ReactNode;
}
interface EmptyStateLockProps extends React$1.HTMLAttributes<HTMLSpanElement> {
    icon?: React$1.ReactNode;
    children?: React$1.ReactNode;
}
/**
 * A surface with nothing in it yet.
 *
 * The important half is `locks`. An empty product that only says "nothing here"
 * leaves the user guessing whether they are stuck or simply early; naming the
 * thing that unlocks each surface turns an empty screen into a sequence.
 *
 * Separate from `UnderDevelopment`, which says *we* have not built it. This one
 * says *you* have not filled it — different cause, different next step.
 */
declare const EmptyState: React$1.ForwardRefExoticComponent<EmptyStateProps & React$1.RefAttributes<HTMLDivElement>>;
/** One not-yet-available surface, and the condition that opens it. */
declare const EmptyStateLock: React$1.ForwardRefExoticComponent<EmptyStateLockProps & React$1.RefAttributes<HTMLSpanElement>>;

interface ErrorBoundaryProps {
    children: ReactNode;
    /**
     * Called once for each error the boundary catches, with React's component
     * stack — where an app reports the error (a log, a counter). The boundary
     * still shows its fallback; this only observes.
     */
    onError?: (error: Error, info: ErrorInfo) => void;
    /** What to show instead of the children once they have thrown. Defaults to a short notice. */
    fallback?: ReactNode;
}
/**
 * Catches a render error in its children and shows a fallback in their place,
 * so one broken region does not blank the whole screen.
 *
 * Usage:
 *
 * ```tsx
 * <ErrorBoundary onError={(error) => report(error)}>
 *   <Region />
 * </ErrorBoundary>
 * ```
 *
 * `onError` is how an app learns what broke; without it the error goes to the
 * console only.
 */
declare class ErrorBoundary extends Component<ErrorBoundaryProps, {
    hasError: boolean;
}> {
    constructor(props: ErrorBoundaryProps);
    static getDerivedStateFromError(): {
        hasError: boolean;
    };
    componentDidCatch(error: Error, errorInfo: ErrorInfo): void;
    render(): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | React$1.ReactPortal | React$1.ReactElement<unknown, string | React$1.JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | React$1.JSX.Element | null | undefined;
}

interface ExchangeOption {
    label: React$1.ReactNode;
    /** The one that was taken. */
    chosen?: boolean;
}
interface ExchangeRecordProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** Who asked — `the agent asks`. */
    asker?: React$1.ReactNode;
    question: React$1.ReactNode;
    /** Why it had to ask — `parse_intent found two readings and was told not to guess`. */
    why?: React$1.ReactNode;
    /** What it offered. Every option, with the taken one marked. */
    options?: ExchangeOption[];
    /** Who answered — `ravi answers`. */
    answerer?: React$1.ReactNode;
    answer?: React$1.ReactNode;
    /** What the answer cost and what happened next — `after 41.2s · the run resumed on round 2`. */
    answerNote?: React$1.ReactNode;
}
/**
 * A question a run asked a person, after it was answered.
 *
 * `ClarifyCard` is the **live** ask — it has controls, and the run is waiting on
 * them. This is the same exchange once it is a record: the question, every
 * option it offered with the one taken marked, who answered and how long the
 * run stood still. Nothing here is pickable, because the choice was made and a
 * trace is never rewritten.
 *
 * **The options that were not taken stay.** *It chose by promise date* is a
 * different fact from *it was offered two readings and chose by promise date* —
 * the second is the one that explains the round that follows.
 *
 * The rails mark the **act**, not the participant: asking is an interruption,
 * answering is what let the run continue. Which colour means `human` is a
 * palette decision and belongs to the layer components.
 */
declare const ExchangeRecord: React$1.ForwardRefExoticComponent<ExchangeRecordProps & React$1.RefAttributes<HTMLDivElement>>;

interface EyebrowProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /**
     * Right-aligned trailing text — a count, a position, a state. Kept separate
     * from `children` so the label stays left and the fact stays right without
     * every call site building its own flex row.
     */
    aside?: React$1.ReactNode;
    /**
     * `muted` (default) for a label being scanned past, `foreground` when it
     * titles a card that has no other heading, `accent` when it names something
     * the reader is being taught.
     */
    tone?: "muted" | "foreground" | "accent";
    children?: React$1.ReactNode;
}
/**
 * The smallest heading in the system: a label over the thing it names.
 *
 * `WHY IT MATTERS`, `1 · CONNECTED`, `OPTIONAL`, `REFERENCED COMPONENTS`. It
 * titles a band of content without the weight — or the 35px and the rule — of
 * a {@link SectionHeader}, so several can sit in one scrolling column and still
 * read as subordinate to the panel's own title.
 *
 * Uppercase at `text-sm` with tracking, because at this size caps are what
 * separate a label from the sentence under it; lowercase at 11px reads as body
 * copy set small. That is also why it is a component rather than four utility
 * classes: the treatment was being retyped, and a label that drifts a weight or
 * a tracking step in one panel stops reading as the same kind of thing.
 *
 * `tone="accent"` is for a label that names something the reader is being
 * *taught* rather than something they are scanning — a callout's kind, a
 * concept's name. Use it rarely; muted is the default for a reason.
 *
 * The label and the aside are centred on each other, not set on one baseline:
 * an aside is often badges or buttons, and a baseline drops them below the label.
 */
declare const Eyebrow: React$1.ForwardRefExoticComponent<EyebrowProps & React$1.RefAttributes<HTMLDivElement>>;

interface ExpandToggleProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
    open: boolean;
    /** What opens — `fetch_filings` — read as `Open fetch_filings` / `Close fetch_filings`. */
    label?: string;
}
declare function Spacer({ className }: {
    className?: string;
}): React$1.JSX.Element;
declare const ExpandToggle: React$1.ForwardRefExoticComponent<ExpandToggleProps & React$1.RefAttributes<HTMLButtonElement>> & {
    Spacer: typeof Spacer;
};

interface FilterBarProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** The filter controls. `FilterChip`s, a `SearchInput`, a toggle. */
    children?: React$1.ReactNode;
    /**
     * What the filters left behind — `8 datasets`, `6 tasks`, `7 waiting`.
     *
     * Sits after a spacer, hard right. It is the answer to the question the
     * filters ask, so it belongs on the same line as them and nowhere else.
     */
    summary?: React$1.ReactNode;
    /**
     * No rule under it and no padding at its ends: whatever holds it is the
     * frame — a table's border under it, the table's edges either side. Off by
     * default, so a bar over a bare list keeps the rule that divides the two.
     */
    seamless?: boolean;
}
interface FilterChipProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
    /** The dimension — `status`, `kind`, `agent`, `age`. */
    label: React$1.ReactNode;
    /** What it is narrowed to. Absent means "not filtered". */
    value?: React$1.ReactNode;
    /** Marks the chip as narrowing the list, so an active filter is visible while scrolling. */
    active?: boolean;
    /**
     * Clear this one filter, without opening its menu.
     *
     * Only for a chip that **is** set: an unset chip has nothing to clear, and an
     * × on it would offer to undo something nobody did. With it, the chip is a
     * pair of controls rather than one — the label opens the picker, the × drops
     * the value — so both are reachable by keyboard and the × carries its own
     * name.
     */
    onRemove?: () => void;
    /** What the × is called, for a screen reader. Defaults to `Clear <label>`. */
    removeLabel?: string;
    /**
     * A filter already applied, shown rather than picked: the chip is text, not a
     * button — no caret, no menu, the value in medium weight on a primary tint —
     * and the × is its only control. What `AppliedFilters` draws.
     */
    readOnly?: boolean;
}
/**
 * The row above a list that narrows it.
 *
 * Every list surface in the system has one: the roster, datasets, tasks,
 * schedules, workflows, the review queue. It is a `<Toolbar>`-shaped thing but
 * kept separate — a toolbar holds actions that *do* something, this holds
 * controls that *hide* rows, and mixing them costs the reader the guarantee
 * that nothing here changes their data.
 */
declare const FilterBar: React$1.ForwardRefExoticComponent<FilterBarProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * One dimension, as a chip that opens a menu.
 *
 * The caret is drawn rather than iconised so the chip reads as
 * one token — `status ▾` — instead of a control with an icon glued to it. It is
 * a `sm` button: the control scale's 26px, the height of the `sm` search
 * beside it.
 */
declare const FilterChip: React$1.ForwardRefExoticComponent<FilterChipProps & React$1.RefAttributes<HTMLButtonElement>>;
/** One choice in a {@link MultiFilterChip}: its value, or a value with a label. */
type FilterChipOption = string | {
    value: string;
    label?: React$1.ReactNode;
};
interface MultiFilterChipProps {
    /** The dimension — `kind`, `agent`, `status`. */
    label: React$1.ReactNode;
    options: FilterChipOption[];
    /** What it is narrowed to. Empty means "not filtered". */
    value: string[];
    onChange: (next: string[]) => void;
    /**
     * Many at once (the default) — a row matches any of them — or one, where
     * picking a choice replaces the last and picking it again clears it.
     */
    multiple?: boolean;
    /**
     * What the chip reads while nothing is picked — `all`, `any time`. The chip
     * then shows the dimension and that word, `Agent: all`, rather than the bare
     * dimension, so a bar of unset chips still says what each one covers. It is
     * not a value: the chip stays inactive and carries no ×.
     */
    allLabel?: React$1.ReactNode;
}
/**
 * A `FilterChip` with its menu: the choices for one dimension, checked as
 * they narrow the list. The chip reads what it is set to — the value, or
 * `3 selected` — and, once set, carries the × that clears it.
 */
declare function MultiFilterChip({ label, options, value, onChange, multiple, allLabel, }: MultiFilterChipProps): React$1.JSX.Element;

interface FloatingPanelProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** What the panel is — `Activity`, `Logs`. */
    title: React$1.ReactNode;
    /** Beside the title — a `live` dot, a count, a view switch. */
    aside?: React$1.ReactNode;
    /** Folded to its bar: the body is hidden and `summary` takes the title's room. */
    collapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    /** What a folded panel still says — `● 3 · 4 layers`. */
    summary?: React$1.ReactNode;
    /** The panel's own controls in its bar, before fold and close — *Show all*, undo · redo. */
    actions?: React$1.ReactNode;
    /** Shows a close control at the end of the bar. */
    onClose?: () => void;
    /** Under the body, above the edge — a total, a link out. */
    footer?: React$1.ReactNode;
    children?: React$1.ReactNode;
    bodyClassName?: string;
}
/**
 * A panel that floats over the work — the run's activity, its log — rather
 * than taking a split of it.
 *
 * It stays open over the work, so it is drawn as a card that is lifted — the
 * card ground, a border and a shadow — and not as a popover, which is the
 * ground of what opens and closes in a moment. Its bar is chrome, as every
 * panel's header is.
 *
 * It sits **on** a canvas, so it can be folded to its bar and closed: a panel
 * that could only be moved out of the way by resizing the work would be a
 * split, and a split is `AppLayoutV2`'s. Folded, it keeps one line of what it
 * would say, so folding it never hides that something is happening.
 *
 * Content-height up to its parent, then its body scrolls: two of these stacked
 * in a column share the height between them.
 */
declare const FloatingPanel: React$1.ForwardRefExoticComponent<FloatingPanelProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The kinds of run Invana opens today — **suggestions, not a limit.**
 *
 * A product that grows a `simulate` kind passes `"simulate"` and the chip draws
 * it. The journal is one list with one filter over it ([SR7]), so the kind is a
 * *column value*, never a panel of its own — and a component that refused an
 * unknown value would make the kit a release blocker for every new one.
 */
type KnownRunKind = "ask" | "import" | "bulk" | "stitch" | "enrich" | "schedule";
/** What a run is, as an identifier — any string at all. See {@link KnownRunKind}. */
type RunKind = KnownRunKind | (string & {});
interface KindChipProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    kind: RunKind;
    /** Not in play — a kind the current filter excludes. */
    dim?: boolean;
}
/**
 * What kind of run this row is: `ask` · `import` · `bulk` · `stitch` · `enrich`.
 *
 * **Neutral on purpose.** A kind is not a status and not a layer: it says which
 * shape of work opened the run, and every kind is equally ordinary. Painting
 * them would put five more hues on a row that already carries a status dot and
 * a layer, and would invite a reader to think `import` is worse than `ask`.
 *
 * Mono, because the value is the engine's own (`kind in (import, bulk)` is a
 * filter a person types), and small, because it sits inside a row that is
 * already carrying an address and a summary.
 */
declare const KindChip: React$1.ForwardRefExoticComponent<KindChipProps & React$1.RefAttributes<HTMLSpanElement>>;

interface LayerSectionProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children" | "title"> {
    layer: Layer;
    /**
     * What this layer amounts to, in the reader's words — `permitted whole`,
     * `4 of 5 models · sliced`, `closed · nothing but the two below`.
     *
     * **A closed layer says so here.** Closing a layer is what picking four
     * models out of six means, and it is a stated field rather than something
     * inferred from *there is an allow rule in this band* — so the band has to
     * print it, or an auditor reads an allow-list as a list of exceptions.
     */
    summary?: React$1.ReactNode;
    /** The layer's `RuleRow`s. None is a real state — see `summary`. */
    children?: React$1.ReactNode;
    /** How many participants the layer holds, shown on the chip. */
    count?: number;
    /**
     * What the layer is painted with — only this band's own layer is read.
     * Omitted, the chip draws in the neutral.
     */
    palette?: LayerPalette;
    /** The layer is out of view for this lens: the whole band dims. */
    dim?: boolean;
}
/**
 * One layer's band of rules, under the layer's own name and summary.
 *
 * A lens reads as five of these stacked — graph data, llm, third party, cache,
 * human — so *what is shut* is answered by scanning five summary lines rather
 * than by reading every rule. That is the shape the Worlds and Guardrails
 * drawers share, which is why the band is a component and not a heading each
 * screen retypes.
 *
 * **A band with no rules still appears.** An absent layer and a layer with
 * nothing in it are different facts: one is *this Graph has no third parties
 * configured*, the other is *it has them and this lens admits none*. A band
 * that vanished when empty would make the two look alike, and the second is the
 * one worth seeing.
 *
 * The rule is subordinate to the band, so the band's label is a `LayerChip`
 * rather than a heading — the panel's own title is the heading, and five
 * headings under it would compete with it.
 */
declare const LayerSection: React$1.ForwardRefExoticComponent<LayerSectionProps & React$1.RefAttributes<HTMLDivElement>>;

type LegendSwatchKind = "dot"
/** A filled 10px square — a column or a bar. */
 | "box"
/** A dashed square outline — a plan or a target a column stands inside. */
 | "outline" | "line" | "dashed" | "arrow" | "ring"
/** The rail down a row — how a trace says which layer a step spent. */
 | "stripe"
/** A box around what it holds — a bounded repetition, drawn by containment. */
 | "bracket"
/** A line the drawing is crossed by, with the mark that names it — a gate. */
 | "rule";
interface LegendItemProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "color"> {
    /**
     * What the mark looks like on the canvas. A legend that draws a dot for
     * something rendered as a dashed line is worse than no legend.
     */
    kind?: LegendSwatchKind;
    /**
     * The mark's colour — a CSS colour or, preferably, a data-palette token:
     * `var(--color-data-aqua)`. Defaults to the current text colour.
     */
    color?: string;
    label: React$1.ReactNode;
    /** Trailing count — `1,912`, `52,100`. */
    count?: React$1.ReactNode;
    /**
     * Make the row a toggle for what it stands for — click it to hide that type
     * on the canvas, again to show it. The row becomes a button with a hover
     * state and `aria-pressed`.
     */
    onToggle?: () => void;
    /** With {@link onToggle}: whether what the row stands for is shown. Default `true`. */
    pressed?: boolean;
    /**
     * Draw the row muted — dimmed swatch, struck-through label — for something
     * the canvas isn't showing. Defaults to `pressed === false` on a toggle.
     */
    muted?: boolean;
}
interface LegendProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** `row` wraps inline under a canvas; `column` stacks in a panel. */
    orientation?: "row" | "column";
    children?: React$1.ReactNode;
}
/**
 * What the colours on a canvas mean.
 *
 * Every canvas in the system carries one: node types, edge kinds, run outcomes,
 * schedule firings, plan dependencies. It is the other half of the rule that
 * colour never carries meaning alone — the palette says which hue, the legend
 * says what the hue is.
 *
 * `kind` exists because these canvases draw more than dots. A dependency that
 * renders as a dashed arrow needs a dashed arrow in the legend, or the legend
 * is describing a different picture.
 */
declare const Legend: React$1.ForwardRefExoticComponent<LegendProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * One entry: the swatch, what it means, and how many. Pass `onToggle` and the
 * entry becomes the switch for its type — the legend is where a reader already
 * looks to find a type, so it is where they hide one.
 */
declare const LegendItem: React$1.ForwardRefExoticComponent<LegendItemProps & React$1.RefAttributes<HTMLDivElement>>;

type TerminalLineKind = "prompt" | "output" | "comment";
/**
 * The severity a **log** line was emitted at, as the runtime recorded it.
 *
 * Distinct from `kind`, which says what part of a *transcript* a line is — a
 * command you typed, what it printed, a comment. A run's log has no prompts and
 * no comments; every line is output, and what varies is how loud it is.
 */
type KnownTerminalLevel = "info" | "warn" | "error" | "debug";
/**
 * The values the kit draws specially — **suggestions, not a limit.** Anything
 * else renders with the neutral token and its own name.
 */
type TerminalLevel = KnownTerminalLevel | (string & {});
interface TerminalLineProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    kind?: TerminalLineKind;
    /**
     * How loud this line is. Tints **one** cell — the one named by
     * `levelColumn` — and nothing else.
     *
     * Only the level word is coloured, never the message: a wall of amber
     * sentences is unreadable, and what a reader scans is the column, not the
     * prose. Setting this also drops the `kind` marker — a log line is not a
     * transcript line and does not want a `→` in front of it.
     *
     * The level **word** stays in `columns`. Colour is never the carrier.
     */
    level?: TerminalLevel;
    /**
     * Which cell of `columns` holds the level word. Defaults to `1`, because a
     * log line reads `time · LEVEL · source · message` and the timestamp comes
     * first in every log anyone has ever read.
     */
    levelColumn?: number;
    /**
     * Columns, for the step-shaped output a run prints — name, detail, timing,
     * result. Given as cells so they align down the transcript instead of each
     * line padding itself with spaces.
     */
    columns?: React$1.ReactNode[];
    children?: React$1.ReactNode;
}
interface TerminalProps extends React$1.HTMLAttributes<HTMLDivElement> {
    children?: React$1.ReactNode;
    /** Shows a blinking block at the end. */
    cursor?: boolean;
    /**
     * `grid-template-columns` for every columned line in this transcript.
     *
     * Set once here rather than per line, because the point of columns is that
     * they line up *down* the transcript — a width chosen per row aligns nothing.
     */
    columnTemplate?: string;
}
/**
 * A shell transcript, as a first-class surface.
 *
 * Some of this product's work happens outside Studio — imports run from the
 * CLI, a scheduler calls the Python API — and the hand-off has to be shown
 * honestly rather than redrawn as a wizard. So this renders what the terminal
 * actually printed.
 *
 * It is presentational: a record of a run that already happened, not a live
 * console. There is no input here, and it does not scroll itself.
 */
declare const Terminal: React$1.ForwardRefExoticComponent<TerminalProps & React$1.RefAttributes<HTMLDivElement>>;
declare const TerminalLine: React$1.ForwardRefExoticComponent<TerminalLineProps & React$1.RefAttributes<HTMLDivElement>>;

/** One line of a run's log, as the runtime emitted it. */
interface LogLine {
    id?: string;
    /** When, already worded — `10:42:01`. */
    at: string;
    level: TerminalLevel;
    /** What emitted it — `graph.query`, `egress`. */
    source?: string;
    message: string;
}
/** How loud a line must be to show: everything, warnings and up, errors only. */
type LogFloor = "all" | "warn" | "error";
interface LogCardProps extends Omit<FloatingPanelProps, "title" | "children" | "summary" | "aside"> {
    /** @default "Logs" */
    title?: React$1.ReactNode;
    /** Every line so far, oldest first. New lines are appended as they arrive. */
    lines: LogLine[];
    /** Lines are still arriving. */
    live?: boolean;
    /** Only lines from this source — a call opened in the activity panel. Controlled with `onSourceChange`. */
    source?: string | null;
    onSourceChange?: (source: string | null) => void;
}
/**
 * The run's log, as it is written — in a panel that floats over the work.
 *
 * The raw record behind the activity panel: every line the runtime emitted,
 * its level the one coloured word ({@link TerminalLine}). It follows new lines
 * while live; **pausing freezes what is shown**, so a line can be read while
 * the run keeps writing, and resuming catches up. Filter by how loud a line
 * is, by words, or by the source a call wrote it from.
 */
declare const LogCard: React$1.ForwardRefExoticComponent<LogCardProps & React$1.RefAttributes<HTMLDivElement>>;

/** What the mark means, as a tone. The same seven `StatusDot` uses, less the dot. */
type MarkTone = "muted" | "info" | "success" | "warning" | "destructive";
interface MarkChipProps extends React$1.HTMLAttributes<HTMLSpanElement> {
    tone?: MarkTone;
    /** `↺ 2 of 3`, `⏸ 1 of 3`, `live`, `↳ delegates`. */
    children?: React$1.ReactNode;
}
/**
 * What happened to this row that its own columns cannot say.
 *
 * A run's trace row already carries a name, a description, a layer, a role and
 * a duration. What it does *not* carry is the exception: this step took two
 * attempts, this one is painting right now, this one asked a person, this one
 * delegated a run of its own. Those are marks — they appear on a handful of
 * rows and they are the rows a reader is looking for.
 *
 * **Outlined, never filled.** A filled chip competes with the row's own name at
 * the same size; an outline reads as an annotation on the name, which is what it
 * is. Mono, because most marks are counts against a bound (`2 of 3`) and the
 * bound is the engine's number.
 *
 * Distinct from `BoundChip`, and the distinction is the point: a bound is what a
 * callable **may** spend, declared before anything ran. A mark is what a run
 * **did** — it exists only in the record, and it is usually the reason a reader
 * opened the trace at all.
 */
declare const MarkChip: React$1.ForwardRefExoticComponent<MarkChipProps & React$1.RefAttributes<HTMLSpanElement>>;

interface MatchCandidate {
    address: string;
    matched: boolean;
}
interface MatchPreviewProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** The pattern as typed, wildcards and all — `graph_data/model/Deals@*`. */
    pattern: string;
    /**
     * The catalogue, each entry saying whether this pattern reaches it. Both
     * halves are needed: see the note on near-misses.
     */
    matches?: MatchCandidate[];
    loading?: boolean;
    /** Cap the list; the rest are counted. Default 8. */
    limit?: number;
}
/**
 * What an address pattern matches **right now**, resolved against the live
 * catalogue as the pattern is typed.
 *
 * **Narrowing is picking, not writing.** Every control in the rule builder
 * offers what the catalogue holds, so nothing can name something that is not
 * there — and this is the surface that makes that true for the one control
 * which *is* free text. A pattern is written against what it visibly bites, not
 * from memory.
 *
 * **The near-misses are shown, greyed, not filtered out.** A preview listing
 * only hits cannot distinguish *this pattern is precise* from *this pattern is
 * wrong* — both render as a short list. Showing what it passed over is how a
 * reader sees that `Deals@1.0.0` missed because they wrote the version out
 * instead of `Deals@*`, which is the mistake that makes a bound quietly stop
 * applying on the next publish.
 *
 * **Nothing matched is a first-class state**, and distinct from a layer with
 * nothing in it. One means the pattern is wrong; the other means the Graph has
 * nothing of that kind configured yet.
 */
declare const MatchPreview: React$1.ForwardRefExoticComponent<MatchPreviewProps & React$1.RefAttributes<HTMLDivElement>>;

interface MenuItemProps extends MenuItem {
    level?: number;
}
interface MenuItem {
    id: string;
    label: string;
    icon?: React$1.ElementType | LucideIcon;
    shortcut?: string;
    /**
     * One muted line under the label — what the row opens or does. The row grows to two
     * lines. It is the row's accessible description (`aria-describedby`), not part of its name.
     */
    description?: React$1.ReactNode;
    className?: string;
    href?: string;
    onClick?: () => void;
    children?: MenuItem[];
    /** Shown but not actionable — dimmed, skipped by the pointer. */
    disabled?: boolean;
    /** Removes or deletes something: drawn in the destructive colour. */
    destructive?: boolean;
    /** A dividing line between groups instead of a row; `label` is not drawn. */
    separator?: boolean;
}
/**
 * A row of a menu; with `children`, a submenu that opens beside it. The submenu
 * opens on hover and on focus, and from the keyboard: → or Enter opens it on its
 * first row, ← or Escape closes it back to its row.
 */
declare const MenuItem: React$1.FC<MenuItemProps>;

/**
 * The ink on the value, for a number whose *state* is the thing being read —
 * `running` while in flight, `ok` when it finished, `failed` when it did not.
 *
 * Omit it for an ordinary measurement. A grid where every tile is coloured
 * carries no signal, and a number that is merely large is not a warning.
 */
type KnownMetricTone = "running" | "success" | "warning" | "error" | "info" | "muted";
/**
 * The values the kit draws specially — **suggestions, not a limit.** Anything
 * else renders with the neutral token and its own name.
 */
type MetricTone = KnownMetricTone | (string & {});
interface MetricTileProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** What is being measured — `accepted`, `served (plan.verified)`, `hit rate`. */
    label: React$1.ReactNode;
    /** The number. `31 of 38`, `91%`, `9.6 s`, `$38.20`. */
    value: React$1.ReactNode;
    /** Why the number is what it is — the denominator, the window, the caveat. */
    caption?: React$1.ReactNode;
    /** Tints the value. See {@link MetricTone} — most tiles should not set it. */
    tone?: MetricTone;
    /**
     * Tints the caption instead — for a caption that is a change, `▲ 8 d vs
     * normal`, where the direction is the signal and the value is a plain figure.
     */
    captionTone?: MetricTone;
    /**
     * How much of a known ceiling has been spent, `0`–`1`, as a 4px bar under the
     * caption. Takes `tone`'s colour when one is set.
     *
     * Only for a value with a **real ceiling** — a budget, a token limit, a lane
     * pool, a task count. Never a rate or a duration: a sliver under `$0.04 of
     * $2.00` says the budget is safe, while the same bar under `12s` would invent
     * a deadline that does not exist.
     */
    meter?: number;
    /**
     * The figure against a target, as a bar under it: `fill` is how far the
     * figure has come and `mark` where the target sits, both `0`–`1` of the
     * scale. `labels` writes the scale's start, the target and its end under it.
     *
     * Unlike `meter`, the target is a line the figure is read against, not a
     * ceiling it spends — the fill may pass it.
     */
    gauge?: {
        fill: number;
        mark: number;
        labels?: [React$1.ReactNode, React$1.ReactNode, React$1.ReactNode];
    };
    /**
     * Set on the warning ground: the one tile in a band that needs a second look
     * — a figure resting on too few records. Say why in a line under the band.
     */
    flagged?: boolean;
    /** Beside the figure, at the right, bottom-aligned — a sparkline of its recent run. */
    aside?: React$1.ReactNode;
    /**
     * `tile` is one of several, boxed, in a strip. `hero` is the one figure an
     * answer turns on — the adjusted odds ratio, net revenue retention — set
     * large on the surface it sits in: no box, the label in sentence case over
     * it, the caption in mono under it, so it reads as a result, not a gauge.
     * `figure` is one of a band of figures inside an answer — boxed like a tile
     * but set like a small hero: the label in sentence case, the value in a
     * larger sans, the caption in mono.
     */
    variant?: "tile" | "hero" | "figure";
    /** A sparkline, or anything else that sits under the value. */
    children?: React$1.ReactNode;
}
interface MetricGridProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** Smallest a tile may get before the grid drops a column. */
    minTileWidth?: number;
    /**
     * Gap between tiles, in px.
     *
     * It is a prop because a tile strip is usually one band of something larger,
     * and a grid that keeps its own tighter rhythm makes the whole surface read
     * as two grids. A board passes its own gap; a standalone strip keeps the
     * default.
     */
    gap?: number;
    /**
     * One strip, the tiles divided by rules instead of spaced apart — for a
     * band of figures that belong to one answer and read left to right. `gap`
     * is ignored.
     */
    joined?: boolean;
    /**
     * With `joined`: no box around the strip, and nothing wasted on its outside
     * — only the rules between tiles are drawn, and the outer tiles sit flush
     * with the text around the grid, as a seamless table's outer columns do.
     * For a strip inside a card or an answer, whose edge already frames it.
     */
    seamless?: boolean;
    /**
     * A fixed number of columns instead of fitting to the width — for a band
     * whose shape is part of what it says: three across, two by two.
     */
    columns?: number;
    children?: React$1.ReactNode;
}
/**
 * One number, with enough around it to be read correctly.
 *
 * `caption` is not decoration. A tile that says `91%` and nothing else invites
 * the reader to supply their own denominator; `of thinkings` stops that. If
 * there is no honest caption, the number probably needs a different surface.
 */
declare const MetricTile: React$1.ForwardRefExoticComponent<MetricTileProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * Tiles at whatever width the panel gives them.
 *
 * `auto-fit` rather than a column count, because the same set of tiles appears
 * in a 420px panel and across a full-width board and should not need a
 * different call site for each.
 */
declare const MetricGrid: React$1.ForwardRefExoticComponent<MetricGridProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * NavMenuItem - one row of the dropdown a nav item can open. Give an item
 * `menuItems` and it becomes a menu trigger instead of a plain button: the
 * `…` overflow in a panel header, a "New…" split action, an account menu.
 */
interface NavMenuItem {
    /** Unique identifier within the menu. */
    id: string;
    /** Row label — a string, or any node if you need your own markup. */
    label: React__default.ReactNode;
    /** Optional leading icon component. */
    icon?: React__default.ElementType;
    /** Keyboard hint, shown right-aligned (display only — bind the key yourself). */
    shortcut?: string;
    disabled?: boolean;
    /** Render the row in the destructive colour (delete, drop, remove…). */
    destructive?: boolean;
    /** Draw a separator immediately above this row. */
    separatorBefore?: boolean;
    onSelect?: () => void;
    /**
     * A submenu: the row opens these beside it (hover, → or Enter; ← or Escape
     * closes it). Its own `onSelect` is not called — the rows inside are the
     * choices.
     */
    children?: NavMenuItem[];
}
/**
 * NavItemConfig - Shared configuration for a single navigation item, used by
 * both NavHorizontal and NavVertical. An item renders as an `<a>` (when `href`
 * is set), a `<button>` (when `onClick` is set), or a static `<div>`.
 */
interface NavItemConfig {
    /** Optional unique key for React rendering, and the item's identity for
     *  `activeKey`. Falls back to `name`. */
    key?: string;
    /** Display name shown in tooltip */
    name: string;
    /** Optional label text to display next to the icon */
    label?: React__default.ReactNode;
    /** Navigation URL (for anchor tag) */
    href?: string;
    /** Click handler (for button behavior) */
    onClick?: () => void;
    /** Additional CSS classes for the item wrapper */
    className?: string;
    /** CSS classes applied when item is active */
    activeClass?: string;
    /** CSS classes for the icon */
    iconClassName?: string;
    /** Classes for the label span alone — a truncation cap, usually
     *  (`max-w-[16ch] truncate`). */
    labelClassName?: string;
    /** Stroke width for the icon (default: 2) */
    iconStroke?: number;
    /** Tooltip position */
    tooltipSide?: "top" | "right" | "bottom" | "left";
    /** Show a separator line after this item */
    showSeperator?: boolean;
    /** Lucide icon component. Optional — items may be label-only (e.g. status-bar text). */
    icon?: React__default.ElementType | LucideIcon;
    /** Custom tooltip content (overrides name) */
    tooltip?: React__default.ReactNode;
    /** Greys the item out and drops every interaction on it. */
    disabled?: boolean;
    /**
     * Inline style passthrough — for a per-item value the theme cannot express,
     * such as a colour carried by the data (a page's own accent). Everything
     * static belongs in `className`.
     */
    style?: React__default.CSSProperties;
    /**
     * Rows of a dropdown opened by this item. With `menuItems` the item is a
     * menu trigger — it needs no `onClick`, and stays highlighted while its menu
     * is open. Ignored when `href` is set.
     */
    menuItems?: NavMenuItem[];
    /**
     * Where `menuItems` hangs off.
     *
     * `'item'` (the default) — the whole item is the trigger. Clicking anywhere
     * on it opens the menu.
     *
     * `'caret'` — a chevron button *inside* the item: the body still selects,
     * and only the caret opens the menu. That is what a page tab needs, and it
     * is why a tab strip could not be built on nav items before.
     */
    menuTrigger?: "item" | "caret";
    /**
     * Draws an inline `×` on the item — a tab that is closed rather than
     * managed. The body still selects; only the `×` closes. The `×` is a sibling
     * of the item's control inside one box, not a child of it, so a tab's
     * accessible name stays its label and no button is nested in it.
     */
    onClose?: () => void;
    /**
     * A count pinned to the item's top-right — unread reviews, waiting questions.
     *
     * The one place in the kit where a rounded capsule is right: a count bubble
     * is a round object, not a rectangle with soft ends (see `@invana/styling`
     * › border radius). Keep it short; it is a signal, not a readout.
     *
     * The badge text sits inside the item, so it contributes to the accessible
     * name; the item's `name` reaches assistive tech through its tooltip. Pass a
     * bare number — anything longer belongs in the tooltip.
     */
    badge?: React__default.ReactNode;
    /**
     * How many things the item holds, right-aligned after its label. Drawn only
     * where the strip shows labels — an `expanded` vertical rail; folded to its
     * icons, the rail drops it.
     */
    count?: React__default.ReactNode;
    /** The count's colour — `warning` for "15 drift". Muted by default. */
    countTone?: TextTone;
    /**
     * The dot on a folded rail's icon, when it should differ from `countTone`: a
     * muted count open (`11` loads) that still flags activity folded (`info`).
     * Defaults to `countTone`; `muted` draws no dot. Set without a `count`, the dot
     * still shows.
     */
    dotTone?: TextTone;
}
/**
 * The visual treatments a strip of nav items can wear.
 *
 * One table, because the kit used to draw these by hand in separate
 * components. `nav` is what nav items have always looked like; `underline` and
 * `folder` are the two tab strips — a panel's views (`TabbedPanel`) and a
 * workbook's pages (`Workbook`) — and `folder-bottom` is the workbook's strip
 * under its pages.
 */
declare const VARIANT: {
    /** The capsule: a filled, ringed chip. Toolbars, rails, header actions. */
    readonly nav: {
        readonly item: "rounded-control ring-1 ring-transparent";
        readonly hover: "hover:bg-primary/10 hover:text-primary hover:ring-primary/25";
        readonly open: "data-[state=open]:bg-primary/15 data-[state=open]:text-primary data-[state=open]:ring-primary/25";
        readonly active: "bg-primary/15 text-primary ring-primary/25";
        readonly strip: "";
    };
    /** The panel tab: accented fill with a rule under it, merging into the body. */
    readonly underline: {
        readonly item: "h-full rounded-none px-3 py-2";
        readonly hover: "hover:text-foreground";
        readonly open: "data-[state=open]:text-foreground";
        readonly active: "bg-primary/10 text-primary border-b-2 border-primary translate-y-px";
        readonly strip: "items-stretch";
    };
    /**
     * The workbook tab: boxed on top / left / right with an *open bottom*, so it
     * punches through the strip's own rule — the classic folder-tab notch. The
     * box wears the rule's own colour and the body's fill, so the active tab and
     * its page read as one surface; the accent is the label plus a 2px line on
     * the tab's outer edge.
     */
    readonly folder: {
        readonly item: "h-full rounded-none px-3 py-2 gap-1.5";
        readonly hover: "hover:text-foreground";
        readonly open: "data-[state=open]:text-foreground";
        readonly active: "z-10 translate-y-px rounded-t-md border border-b-0 border-border bg-card text-primary shadow-[inset_0_2px_0_var(--color-primary)]";
        readonly strip: "items-stretch";
    };
    /** The folder tab turned over, for a strip under its pages: open at the top, rounded below, accent line underneath. */
    readonly "folder-bottom": {
        readonly item: "h-full rounded-none px-3 py-2 gap-1.5";
        readonly hover: "hover:text-foreground";
        readonly open: "data-[state=open]:text-foreground";
        readonly active: "z-10 mt-[-1px] rounded-b-md border border-t-0 border-border bg-card text-primary shadow-[inset_0_-2px_0_var(--color-primary)]";
        readonly strip: "items-stretch";
    };
};
type NavItemsVariant = keyof typeof VARIANT;
interface NavItemsProps {
    items: NavItemConfig[];
    /** Layout orientation — drives default icon size, padding, tooltip side and separator. */
    orientation?: "horizontal" | "vertical";
    /** Default tooltip side when an item doesn't specify one. */
    tooltipSide?: "top" | "right" | "bottom" | "left";
    /** Default icon classes when an item doesn't specify `iconClassName`. */
    iconClassName?: string;
    /** Visual treatment — see {@link VARIANT}. Defaults to `nav`. */
    variant?: NavItemsVariant;
    /**
     * The selected item's key (`item.key ?? item.name`).
     *
     * Passing it makes the strip **controlled**: the internal highlight is
     * bypassed entirely and the caller owns which item is lit. Omit it and the
     * strip keeps its own state exactly as it always has.
     */
    activeKey?: string;
    /** Fires with the item's key whenever selection changes, controlled or not. */
    onActiveChange?: (key: string) => void;
    /**
     * `'tabs'` announces the strip as a tab list and gives it tab keyboard
     * behaviour: `role="tablist"` on the container, `role="tab"` +
     * `aria-selected` per item, ONE tab stop for the whole strip (roving
     * tabindex), and ← → ↑ ↓ Home End moving between items with selection
     * following focus — the same model Radix's tabs use.
     *
     * `'none'` (the default) leaves items as the plain buttons and links they
     * have always been.
     */
    selectionMode?: "none" | "tabs";
    /** Item key → the `id` of the panel it controls, for `aria-controls`. */
    panelId?: (key: string) => string;
    /**
     * Fold the items that do not fit into a `…` dropdown at the end of the strip.
     *
     * **Off by default.** A strip only becomes responsive because its owner asked
     * it to — a toolbar that would rather scroll, or one whose items must all
     * stay visible, is unaffected by this existing.
     *
     * Requires the strip to have a bounded width to measure against: put
     * `min-w-0` on it (or on its flex parent) or it will report that everything
     * fits, forever. Ignored on a vertical strip, which grows downward.
     */
    overflow?: boolean;
    /** Accessible name and tooltip for the overflow trigger. */
    overflowLabel?: string;
    /**
     * Vertical only. The same items, stretched to the rail's width with their
     * label (`label`, else `name`) and `count` beside the icon. Icon, padding,
     * hover and active state are the folded rail's, so opening the rail moves
     * nothing but the text in; the tooltip goes, as the label now says it.
     */
    expanded?: boolean;
    /** Classes for the strip container. Only rendered when the strip needs one —
     *  see the note on the return value in {@link NavItems}. */
    className?: string;
}
/**
 * NavItems - Shared renderer for navigation items. Renders href / onClick /
 * static items with identical styling so all three share the same padding,
 * primary hover + active highlight, and icon size.
 *
 * **What it returns.** With neither `selectionMode` nor `overflow` set it
 * returns a bare fragment, exactly as it always has, and the caller's own
 * wrapper lays the items out — every existing consumer is untouched. Ask for
 * either and it renders its own container, because both need one: a tab list
 * needs an element to carry `role="tablist"` and the keyboard handler, and
 * overflow needs an element whose width is the budget.
 */
declare const NavItems: React__default.FC<NavItemsProps>;
interface NavSection {
    content?: React__default.ReactNode;
    className?: string;
}
interface BaseNavProps {
    className?: string;
    orientation: "horizontal" | "vertical";
    sections: {
        start?: NavSection;
        center?: NavSection;
        end?: NavSection;
    };
}
/**
 * Base navigation component that handles both orientations
 * Use NavHorizontal or NavVertical wrappers for better DX
 */
declare const NavBase: React__default.FC<BaseNavProps>;

/** One section of the dialog, as a row of its `leftNav`. */
interface NavDialogItem {
    /** The section's identity, as `activeKey` and `onSelect` name it. */
    key: string;
    label: string;
    /** A lucide icon (or any component), drawn at 16px before the label. */
    icon?: React$1.ElementType;
}
/** Rows of the `leftNav` under one label — `Account`, `Workspace`, `Admin`. */
interface NavDialogGroup {
    /** The group's label; omit for a group that needs none (the first, usually). */
    label?: string;
    items: NavDialogItem[];
}
interface NavDialogProps {
    open: boolean;
    /** `false` when Escape, the close button or the overlay closes it. */
    onOpenChange: (open: boolean) => void;
    /** Across the top — `Settings`. */
    title: React$1.ReactNode;
    /** Read to screen readers when the dialog opens; not drawn. */
    description?: React$1.ReactNode;
    groups: NavDialogGroup[];
    /** The section shown in the content pane. */
    activeKey: string;
    /** A `leftNav` row was picked. The dialog holds no selection of its own. */
    onSelect: (key: string) => void;
    /** A search box over the `leftNav` that narrows its rows by label. On by default. */
    searchable?: boolean;
    searchPlaceholder?: string;
    /** Pinned under the `leftNav` — a link out, a version line. */
    leftNavFooter?: React$1.ReactNode;
    /** The active section's content. It scrolls; the `leftNav` stays put. */
    children: React$1.ReactNode;
    /** On the dialog's box — its width or height. */
    className?: string;
}
/**
 * A dialog of sections: a `leftNav` of grouped rows on the left, the picked
 * section on the right. For the work a reader does without leaving what they
 * are on — settings, an admin record, a connection's details.
 *
 * Controlled both ways: the consumer owns `open` and `activeKey`, so either can
 * live in the URL. A section that drills into a record draws its own
 * breadcrumb (`RecordHeader`) inside `children`.
 *
 * The box is the Settings modal's size (about 1470 x 960) and keeps it whichever section is shown, so switching sections
 * never moves the dialog's edges.
 *
 * @example
 * ```tsx
 * <NavDialog
 *   open={open}
 *   onOpenChange={setOpen}
 *   title="Settings"
 *   groups={[{ items: [{ key: "appearance", label: "Appearance", icon: Palette }] }]}
 *   activeKey={section}
 *   onSelect={setSection}
 * >
 *   {section === "appearance" && <Appearance />}
 * </NavDialog>
 * ```
 */
declare function NavDialog({ open, onOpenChange, title, description, groups, activeKey, onSelect, searchable, searchPlaceholder, leftNavFooter, children, className, }: NavDialogProps): React$1.JSX.Element;

/**
 * NavHorizontalItem - Configuration for a single horizontal navigation item
 *
 * @example
 * ```tsx
 * const items: NavHorizontalItem[] = [
 *   {
 *     name: 'Dashboard',
 *     icon: Home,
 *     label: 'Dashboard', // Optional: shows text next to icon
 *     onClick: () => navigate('/dashboard')
 *   },
 *   {
 *     name: 'Settings',
 *     icon: Settings,
 *     href: '/settings',
 *     showSeperator: true
 *   }
 * ];
 * ```
 */
type NavHorizontalItem = NavItemConfig;
/**
 * Everything `NavItems` takes except the orientation, which this component
 * fixes. Forwarding the whole surface is what lets a header opt into
 * `overflow`, `variant` or tab semantics without reaching past the wrapper.
 */
interface NavHorizontalItemsProps extends Omit<NavItemsProps, 'orientation' | 'items'> {
    items: NavHorizontalItem[];
}
declare const NavHorizontalItems: React__default.FC<NavHorizontalItemsProps>;
/**
 * NavHorizontal - Horizontal navigation component for headers/top navigation
 *
 * @example
 * ```tsx
 * <NavHorizontal
 *   // Custom content at left (e.g., logo, brand)
 *   left={<Logo />}
 *
 *   // Navigation items in the left section
 *   leftNavItems={[
 *     { name: 'Home', label: 'Home', onClick: () => navigate('/') },
 *     { name: 'Products', label: 'Products', href: '/products' }
 *   ]}
 *
 *   // Content that should be centered
 *   center={<SearchBar />}
 *
 *   // Navigation items in the center
 *   centerNavItems={[
 *     { name: 'Features', label: 'Features', href: '/features' }
 *   ]}
 *
 *   // Right side navigation items
 *   rightNavItems={[
 *     { name: 'Login', label: 'Login', variant: 'outline', onClick: handleLogin }
 *   ]}
 *
 *   // Custom content at right (e.g., user menu, notifications)
 *   right={<UserMenu />}
 * />
 * ```
 *
 * @remarks
 * - `left`/`center`/`right`: For arbitrary React content
 * - `leftNavItems`/`centerNavItems`/`rightNavItems`: For navigation items with labels and click handlers
 * - All props are optional - use only what you need
 */
interface NavHorizontalProps {
    /** Custom content rendered on the left */
    left?: React__default.ReactNode;
    /** Navigation items for the left section */
    leftNavItems?: NavHorizontalItem[];
    /** Custom content rendered in the center */
    center?: React__default.ReactNode;
    /** Navigation items for the center section */
    centerNavItems?: NavHorizontalItem[];
    /** Custom content rendered on the right */
    right?: React__default.ReactNode;
    /** Navigation items for the right section */
    rightNavItems?: NavHorizontalItem[];
    /** Additional CSS classes for the navigation container */
    className?: string;
}
declare const NavHorizontal: React__default.FC<NavHorizontalProps>;

/**
 * NavVerticalItem - Configuration for a single navigation item
 *
 * @example
 * ```tsx
 * const items: NavVerticalItem[] = [
 *   {
 *     name: 'Dashboard',
 *     icon: Home,
 *     onClick: () => navigate('/dashboard')
 *   },
 *   {
 *     name: 'Settings',
 *     icon: Settings,
 *     href: '/settings',
 *     showSeperator: true
 *   }
 * ];
 * ```
 */
type NavVerticalItem = NavItemConfig;
/** Items under one optional label; the label shows only when the rail is expanded. */
interface NavVerticalGroup {
    label?: React__default.ReactNode;
    items: NavVerticalItem[];
}
/**
 * The rail's own expand / collapse switcher, drawn as the last item at its foot
 * by the same `NavItems` as every other item. Icons are the caller's, so the
 * kit names no icon library.
 */
interface NavVerticalToggle {
    /** Shown while folded: the item that opens the rail. */
    expandIcon: React__default.ElementType;
    /** Shown while open: the item that folds it. */
    collapseIcon: React__default.ElementType;
    /** Defaults to "Expand". */
    expandLabel?: string;
    /** Defaults to "Collapse". */
    collapseLabel?: string;
    /** A key hint (`⌘B`) shown after the label while the rail is open; folded, the rail drops it. Display only. */
    shortcut?: string;
}
/** The expanded rail's head: its title, its buttons, and a slot under them (a picker card). */
interface NavVerticalHeader {
    title: React__default.ReactNode;
    actions?: React__default.ReactNode;
    below?: React__default.ReactNode;
}
/**
 * Everything `NavItems` takes except the orientation, which this component
 * fixes — so a rail can opt into `variant`, controlled selection or tab
 * semantics without reaching past the wrapper. (`overflow` is ignored on a
 * vertical strip: it grows downward, where there is always room.)
 */
interface NavVerticalItemsProps extends Omit<NavItemsProps, 'orientation' | 'items'> {
    items: NavVerticalItem[];
}
declare const NavVerticalItems: React__default.FC<NavVerticalItemsProps>;
/**
 * NavVertical - Vertical navigation component for sidebars
 *
 * @example
 * ```tsx
 * <NavVertical
 *   // Custom content at top (e.g., logo, branding)
 *   top={<div className="p-2"><Logo /></div>}
 *
 *   // Navigation items with icons, tooltips, and interactions
 *   topNavItems={[
 *     { name: 'Home', icon: Home, onClick: () => navigate('/') },
 *     { name: 'Search', icon: Search, href: '/search' },
 *     { name: 'Settings', icon: Settings, onClick: handleSettings, showSeperator: true }
 *   ]}
 *
 *   // Content that should be centered/flexible (e.g., notifications, status)
 *   middle={<NotificationBell />}
 *
 *   // Bottom navigation items
 *   bottomNavItems={[
 *     { name: 'Help', icon: HelpCircle, onClick: openHelp },
 *     { name: 'Profile', icon: User, href: '/profile' }
 *   ]}
 *
 *   // Custom content at bottom (e.g., user avatar, logout button)
 *   bottom={<UserAvatar />}
 * />
 * ```
 *
 * @remarks
 * - `top`/`bottom`: For arbitrary React content (logos, avatars, custom JSX)
 * - `topNavItems`/`bottomNavItems`: For navigation items with icons, tooltips, and click handlers
 * - `middle`: Content that fills the flexible space between top and bottom
 * - All props are optional - use only what you need
 */
interface NavVerticalProps {
    /** Custom content rendered at the very top */
    top?: React__default.ReactNode;
    /** Navigation items with icons and interactions for the top section */
    topNavItems?: NavVerticalItem[];
    /** Custom content rendered in the flexible middle section */
    middle?: React__default.ReactNode;
    /** Custom content rendered at the very bottom */
    bottom?: React__default.ReactNode;
    /** Navigation items with icons and interactions for the bottom section */
    bottomNavItems?: NavVerticalItem[];
    /** Additional CSS classes for the navigation container */
    className?: string;
    /**
     * Items in groups, after `topNavItems`. Each group has a head of one height:
     * its `label` when expanded, a short rule when folded (or when it has no
     * label), so the icons keep their place as the rail flips. Folded, an item
     * whose `dotTone` (or, with a `count`, its `countTone`) is not muted shows a
     * dot of that tone on its icon.
     */
    groups?: NavVerticalGroup[];
    /** The expanded rail's title, its buttons and a slot under them; hidden when folded. */
    header?: NavVerticalHeader;
    /**
     * The rail opened to show each item's label and `count` beside its icon.
     * Every item is drawn by the same `NavItems` either way, so icon, padding,
     * hover and active state do not change — only the width and the text.
     * Passing it makes the rail controlled; omit it and the rail keeps its own
     * state, starting at `defaultExpanded`.
     */
    expanded?: boolean;
    /** Where an uncontrolled rail starts. Defaults to folded. */
    defaultExpanded?: boolean;
    /** Fires with the new state whenever the switcher flips it. */
    onExpandedChange?: (expanded: boolean) => void;
    /** Draws the expand / collapse switcher as the rail's last item. */
    toggle?: NavVerticalToggle;
    /** The lit item's key (`key ?? name`), across every list on the rail. */
    activeKey?: string;
}
declare const NavVertical: React__default.FC<NavVerticalProps>;

interface NestedMenuProps {
    menuItems: MenuItemProps[];
    className?: string;
}
declare const NestedMenu: React__default.FC<NestedMenuProps>;

interface OverflowMenuItem {
    key: string;
    label: React$1.ReactNode;
    onSelect: () => void;
    disabled?: boolean;
    /** It removes or deletes something: drawn in the destructive colour. */
    destructive?: boolean;
    /** A line above this item, to set a group apart — Delete, usually. */
    separatorBefore?: boolean;
}
interface OverflowMenuProps {
    /**
     * The button's accessible name, naming what it acts on — "More for airways".
     * Required: an icon-only button has no other name.
     */
    label: string;
    items: OverflowMenuItem[];
    align?: "start" | "end";
    className?: string;
}
/**
 * The ⋯ button at the end of a row or a header, and the actions behind it.
 * It stops its clicks from reaching the row around it, so a row that opens on
 * click can still hold one.
 */
declare function OverflowMenu({ label, items, align, className }: OverflowMenuProps): React$1.JSX.Element;

/** Where an agent or a skill comes from. */
type Origin = "core" | "install" | "graph" | "fork";
interface OriginBadgeProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    origin: Origin;
}
/**
 * Where an agent or a skill comes from: `core` ships with Invana and is in
 * every Graph · `install` was built in the Agent Builder for this deployment ·
 * `graph` belongs to one Graph · `fork` is a copy of another.
 *
 * Neutral, because an origin is not a status: no origin is better than another.
 * Only `core` adds a mark — a lock, because a core agent can be paused and never
 * removed. The lock is the one thing a reader cannot infer from the word, so it
 * carries an accessible name of its own (*core · cannot be removed*) rather than
 * hiding behind the text beside it.
 */
declare const OriginBadge: React$1.ForwardRefExoticComponent<OriginBadgeProps & React$1.RefAttributes<HTMLSpanElement>>;

interface PanelBoxProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /**
     * What this band is — `Input · what opened this run`, `result.json`, `Log`.
     * Without one there is no label bar: the box still frames its content, which
     * is how a band of figures sits on a board as it sits in an answer card.
     */
    title?: React$1.ReactNode;
    /**
     * The fact on the right of the header — `214 lines · tailing`, `rendered from
     * result.json`, a `<Badge>`, a count.
     *
     * Facts and affordances, never a toolbar. A band that needs icon buttons in
     * its header is a panel, and a panel is {@link PanelContent}.
     */
    aside?: React$1.ReactNode;
    /**
     * Drop the body padding, so a full-bleed child meets the border: a canvas, a
     * `DataTable` whose header rule should line up with the box, a chart.
     */
    flush?: boolean;
    /**
     * Take the parent's height instead of the content's, the body growing into
     * it — a canvas or a map that is the whole page, which has no content height
     * of its own and would otherwise draw at 0.
     */
    fill?: boolean;
    /**
     * A line under the body — where a band's facts about itself sit: when it was
     * read, from where, how long it took (`10:42 · EU · H1 2026 · 41 ms`). Muted,
     * one line, never actions.
     */
    footer?: React$1.ReactNode;
    children?: React$1.ReactNode;
    headerClassName?: string;
    bodyClassName?: string;
}
/**
 * One band of a board: a bordered box, with a label bar over it when it
 * has a `title`.
 *
 * A board is a scrolling column of these — tiles, then the flow, then
 * Input beside `result.json`, then the Log. Each box is **content-height and
 * owns no scroller**: the column scrolls, so a band that scrolled itself would
 * hide its own content behind a second bar.
 *
 * Not {@link PanelContent}, which is the other shape: that one fills its
 * parent's height, owns an `overflow-y-auto` body, drops its border because it
 * sits inside panel chrome, and types its header's right side as nav items. All
 * four are wrong for a band. Two components because they are two objects, not
 * one object with a variant.
 *
 * Not {@link SectionHeader} either — that titles a section *inside* a scrolling
 * panel and carries a rule instead of a border box. This is the border box, so
 * its label is an {@link Eyebrow}: the smallest heading, subordinate to the
 * page's own title, which is what a band of six should be.
 */
declare const PanelBox: React$1.ForwardRefExoticComponent<PanelBoxProps & React$1.RefAttributes<HTMLDivElement>>;

interface PanelContentProps {
    /** Header title as a node — rendered as-is, so you own its typography. */
    title?: React__default.ReactNode;
    /** Header title as plain text, rendered in the default panel header style. */
    titleText?: string;
    /**
     * How many things the panel holds — `4`, `12 changed` — beside the title,
     * muted. A fact about the panel, so always shown, unlike its actions.
     */
    count?: React__default.ReactNode;
    children?: React__default.ReactNode;
    /** Classes for the outer card. */
    className?: string;
    headerClassName?: string;
    bodyClassName?: string;
    footerContent?: React__default.ReactNode;
    footerClassName?: string;
    /**
     * Actions on the right of the title bar, as `NavHorizontal` items. A panel
     * header has one action area — the right — so this is the item list itself
     * rather than the full `NavHorizontal` props that `PanelStack` and
     * `TabbedPanel` take: there is no left or centre slot to fill here, and the
     * title already owns the left.
     *
     * Give an item `menuItems` and it becomes a `…` overflow dropdown.
     *
     * ```tsx
     * headerActions={[
     *   { name: "Refresh", icon: RefreshCw, onClick: refetch },
     *   { name: "More options", icon: MoreHorizontal, menuItems: [
     *     { id: "export", label: "Export as CSV", onSelect: exportCsv },
     *   ] },
     *   { name: "Close panel", icon: X, onClick: close },
     * ]}
     * ```
     *
     * Closing is one of these and nothing more — there is no `onClose` prop. A
     * panel that dismisses lists a close item like any other action, which is
     * why the two look and behave identically.
     */
    headerActions?: NavHorizontalItem[];
    /**
     * Keep the header actions hidden until the header is hovered or focused (or
     * a menu inside them is open). Defaults to `false` — unlike a `PanelStack`
     * section, a `PanelContent` is one panel rather than one of a column, so its
     * actions are not noise. A close affordance in particular should not have to
     * be hunted for.
     */
    actionsOnHover?: boolean;
}
declare function PanelContent({ title, titleText, count, children, className, headerClassName, bodyClassName, footerContent, footerClassName, headerActions, actionsOnHover, }: PanelContentProps): React__default.JSX.Element;

interface PanelStackSection {
    /** Unique identifier for the section within the stack. */
    id: string;
    /**
     * Header content in the always-visible title bar. A plain string gets the
     * default VS-Code header styling (compact, uppercase, muted). Pass any
     * React node (an element with your own icon, badges, colours, casing…) to
     * take full control — the node is rendered as-is, without the forced
     * typography.
     */
    title: React$1.ReactNode;
    /** Body content, revealed when the section is expanded and scrolled within. */
    content: React$1.ReactNode;
    /** Optional leading icon component, shown before the title. */
    icon?: React$1.ElementType;
    /**
     * How many things the section holds — `4`, `12 changed` — beside the title,
     * muted. A fact, not an action: always shown, even while the actions wait
     * for hover, and while the section is collapsed.
     */
    count?: React$1.ReactNode;
    /**
     * Actions on the right of the title bar, as `NavHorizontal` items — the same
     * list `PanelContent` and `TabbedPanel` take, so a header is described once
     * and reads the same everywhere. A header has one action area, so this is
     * the item list itself rather than left/centre/right slots; the title owns
     * the left. Give an item `menuItems` and it becomes the `…` overflow
     * dropdown.
     *
     * ```tsx
     * headerActions: [
     *   { name: "Refresh", icon: RefreshCw, onClick: refetch },
     *   { name: "More options", icon: MoreHorizontal, menuItems: [
     *     { id: "sort", label: "Sort oldest first", onSelect: sort },
     *   ] },
     * ]
     * ```
     */
    headerActions?: NavHorizontalItem[];
    /**
     * Keep `headerActions` hidden until the header is hovered or focused (or a
     * menu inside them is open) — VS Code's quiet view header. Defaults to
     * `true`. A count that must always read is `count`.
     */
    actionsOnHover?: boolean;
    /** Start the section collapsed (header only). Defaults to `false`. */
    defaultCollapsed?: boolean;
    /**
     * Initial expanded size, as a share of the stack. A number/`"%"` string is a
     * percentage; append `px`/`rem`/`vh` for absolute units. When omitted, the
     * remaining height is split evenly across the expanded sections.
     */
    defaultSize?: number | string;
    /**
     * Minimum expanded size (below which a drag collapses the section). Defaults
     * to `headerHeight + 64` px so an expanded section always shows some content.
     */
    minSize?: number | string;
}
/**
 * Drive a stack from outside — open the section a route just navigated to,
 * close one a filter emptied.
 *
 * **Why this is a handle and not a `collapsed` prop.** The stack's geometry is
 * owned by the resizable group: a drag past `minSize` collapses a section, and
 * releasing it opens one again. A controlled `collapsed` map would be a second
 * owner of that state and would fight every drag — the parent would re-assert
 * a stale value the moment the user let go. So the stack stays the owner,
 * reports every change through `onCollapsedChange`, and takes instructions
 * through this handle.
 */
interface PanelStackHandle {
    /** Open a section, taking the room from the tallest expanded sibling. */
    expand: (id: string) => void;
    /** Collapse a section to its header. */
    collapse: (id: string) => void;
    /** Collapse it if open, open it if collapsed — what the header click does. */
    toggle: (id: string) => void;
    /** Whether that section is currently collapsed. */
    isCollapsed: (id: string) => boolean;
}
interface PanelStackProps {
    /** Ordered list of sections that make up the stack. */
    sections: PanelStackSection[];
    /**
     * Imperative access to the stack — see {@link PanelStackHandle}. Use it when
     * something outside the stack decides a section should be open: a route, a
     * drill-in, a search that landed in a collapsed list.
     *
     * ```tsx
     * const stack = React.useRef<PanelStackHandle>(null)
     * React.useEffect(() => stack.current?.expand(openDrawer), [openDrawer])
     * <PanelStack stackRef={stack} sections={…} />
     * ```
     */
    stackRef?: React$1.Ref<PanelStackHandle>;
    /**
     * Called whenever a section opens or closes — by a header click, by a drag
     * past `minSize`, or through {@link PanelStackHandle}. Receives the whole
     * map, so a consumer can persist the shape of the column.
     */
    onCollapsedChange?: (collapsed: Record<string, boolean>) => void;
    /**
     * Height of each section's title bar, in pixels. Doubles as the collapsed
     * size so a collapsed section shows only its header. Defaults to `35`.
     */
    headerHeight?: number;
    /** Show a grip in the drag dividers between expanded sections. */
    withHandle?: boolean;
    /** Extra classes merged onto the outer group (it fills its parent by default). */
    className?: string;
    /** Extra classes merged onto every section header. */
    headerClassName?: string;
    /** Extra classes merged onto every section body. */
    bodyClassName?: string;
}
/**
 * A vertical stack of collapsible, resizable panels — the VS Code "view
 * container" layout. Every section header stays visible; expanding a section
 * fills the remaining column height, and when several are open they share that
 * height with draggable dividers between them ("show both partially"). Each
 * section collapses to just its header, independently of the others.
 *
 * Unlike an `Accordion` (whose panels size to their content), a `PanelStack`
 * fills the full height of its container, so wrap it in a sized parent
 * (`h-screen`, a flex/grid track, a fixed-height sidebar…).
 *
 * ```tsx
 * <div className="h-screen w-72">
 *   <PanelStack
 *     sections={[
 *       { id: "changes", title: "Changes", content: <ChangesList /> },
 *       { id: "graph", title: "Graph", content: <CommitGraph /> },
 *     ]}
 *   />
 * </div>
 * ```
 */
declare function PanelStack({ sections, stackRef, onCollapsedChange, headerHeight, withHandle, className, headerClassName, bodyClassName, }: PanelStackProps): React$1.JSX.Element;

/**
 * What a run did with a participant it was allowed — **suggestions, not a
 * limit.** A product with a seventh verdict passes it and the row draws it in
 * the neutral.
 */
type KnownParticipantVerdict = "touched" | "never touched" | "refused" | "miss" | "denied";
type ParticipantVerdict = KnownParticipantVerdict | (string & {});
interface ParticipantRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** The participant, as the world addresses it — `model/Routes@v4`. */
    address: string;
    verdict: ParticipantVerdict;
    /** What happened — `1,284 rows · step 7`, `allowed, and nothing asked for it`. */
    note?: React$1.ReactNode;
    /**
     * The tone the verdict is read in. Defaults: `touched` succeeds, `refused`
     * and `denied` are destructive, everything else is muted — *allowed and never
     * reached for* is not a failure, it is an invitation to narrow.
     */
    tone?: "success" | "muted" | "warning" | "destructive";
    /**
     * How the **address** is drawn. Derived from the verdict — `refused` strikes
     * it in place, `never touched` mutes it — and overridable for a vocabulary
     * the kit has not seen.
     *
     * Striking is `AddressChip`'s job and not this row's: the address is struck
     * everywhere a refusal is shown, and two components deciding that
     * independently is how one surface comes to strike and another to hide.
     */
    addressTone?: AddressTone;
}
/**
 * One participant a run could have spent, and what it actually did with it.
 *
 * The Lens reading of a run is a list of these under their layers: every
 * address the world allowed, each marked `touched` · `never touched` ·
 * `refused`. **Nothing is filtered out**, because the list is not an inventory
 * of what ran — it is the gap between *declared* and *did*, and each kind of
 * gap names a different act. Three allowed and never touched is an invitation
 * to narrow the world; a refusal is an invitation to widen it, or to accept
 * that the graph cannot answer inside it.
 *
 * It is not `RuleRow`: a rule is a sentence about what *may* happen, written
 * before anything ran. This is a fact about one execution.
 */
declare const ParticipantRow: React$1.ForwardRefExoticComponent<ParticipantRowProps & React$1.RefAttributes<HTMLDivElement>>;

interface PropertyListProps extends React$1.HTMLAttributes<HTMLDListElement> {
    /**
     * Width of the label column. One value for the whole list, so every value
     * starts on the same x — the reason to use this rather than a row of flexes.
     * `"auto"` sizes the column to the widest label, for a short list of known
     * labels such as the answers to an ask.
     */
    labelWidth?: number | "auto" | (string & {});
    /**
     * `summary` sets the rows tight — a settled answer read at a glance, such as
     * the values an ask was answered with, or a proposal's terms.
     */
    variant?: "default" | "summary";
    children?: React$1.ReactNode;
}
interface PropertyRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    label: React$1.ReactNode;
    children?: React$1.ReactNode;
    /** Renders the value in the mono face — an id, a key, a query fragment. */
    mono?: boolean;
    /** A muted fact about the value, right-aligned after it — what wrote it, and when. */
    meta?: React$1.ReactNode;
}
/**
 * What one selected thing *is*, as label/value pairs.
 *
 * The inspector's body: a node's properties, an agent's bindings, a proposal's
 * draft, a run's parameters. A `<dl>` because that is what this is — pairs, not
 * a two-column table and not a form.
 *
 * The label column is fixed by the list rather than by each row, so values line
 * up down the panel. A ragged value column is the thing that makes an inspector
 * read as noise.
 */
declare const PropertyList: React$1.ForwardRefExoticComponent<PropertyListProps & React$1.RefAttributes<HTMLDListElement>>;
declare const PropertyRow: React$1.ForwardRefExoticComponent<PropertyRowProps & React$1.RefAttributes<HTMLDivElement>>;

interface ProposalCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** What is being proposed — `Draft pattern`. Left out when the frame around the card already says it. */
    title?: React$1.ReactNode;
    /** Where it came from — `from the agent's result`. */
    source?: React$1.ReactNode;
    /** The draft itself. A `PropertyList`, usually. */
    children?: React$1.ReactNode;
    /**
     * The draft without its muted box — for a card whose frame is already its
     * own, such as a proposal under an answer, where a box inside it is a box
     * inside a box.
     */
    flush?: boolean;
    /** What the proposal rests on — the instances, as a table or list. */
    evidence?: React$1.ReactNode;
    /**
     * The evidence without its box — for evidence that is a `seamless` table or
     * grid, drawing only the rules between its rows, whose edge the card's own
     * frame already is.
     */
    seamless?: boolean;
    /** A heading for the evidence — `The six instances`. */
    evidenceTitle?: React$1.ReactNode;
    /** Scope of the evidence — `30 days`. */
    evidenceMeta?: React$1.ReactNode;
    /** What authoring would actually write. */
    consequence?: React$1.ReactNode;
    /** Author / reject / reassign. */
    actions?: React$1.ReactNode;
    /** Written: what was made — `Alert created` — stamped above the draft. */
    done?: React$1.ReactNode;
}
/**
 * An agent proposes; a person publishes.
 *
 * Nothing here exists in the graph yet — the draft is a shape the agent found,
 * and authoring is what writes it. The card is built so that separation is
 * legible: the draft and the evidence it rests on are shown together, so the
 * decision is made against the instances rather than against a summary of them.
 *
 * `consequence` says what authoring will write. A person approving something
 * should not have to infer the side effects.
 */
declare const ProposalCard: React$1.ForwardRefExoticComponent<ProposalCardProps & React$1.RefAttributes<HTMLDivElement>>;

type Verdict = "appreciate" | "depreciate";
interface DotRatingProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onChange"> {
    value: number;
    max?: number;
    onChange?: (value: number) => void;
    /** Read-only display, e.g. inside a history entry. */
    readOnly?: boolean;
    label?: string;
}
interface RatingControlProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onChange"> {
    verdict?: Verdict;
    onVerdictChange?: (v: Verdict) => void;
    weight: number;
    onWeightChange?: (w: number) => void;
    maxWeight?: number;
    /** What the rating refines — a pattern name. */
    refines?: React$1.ReactNode;
    /** Who is rating. An `AgentChip`, usually. */
    by?: React$1.ReactNode;
    /** The note field, and anything else the caller wants under the controls. */
    children?: React$1.ReactNode;
}
/**
 * A small integer, as dots.
 *
 * Weight is 1–3, so a slider or a number input would both be heavier than the
 * value they carry. Dots read at a glance and are still a real radio group
 * underneath. Lives beside `RatingControl` rather than in `ui/` because it is
 * the only thing that uses it; promote it if a second caller appears.
 */
declare const DotRating: React$1.ForwardRefExoticComponent<DotRatingProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * A person's verdict on an agent's result.
 *
 * This is the capture signal the learning loop runs on: accepting or rejecting
 * with a weight becomes a Learning that rates the observation and refines the
 * pattern behind it. So the control states its consequence rather than implying
 * it — `by` and `refines` are shown on the control itself.
 *
 * Appreciate and depreciate are one control with two positions, not two
 * buttons: it is a single decision with a sign, and two buttons would invite
 * pressing both.
 */
declare const RatingControl: React$1.ForwardRefExoticComponent<RatingControlProps & React$1.RefAttributes<HTMLDivElement>>;

/** A crumb the reader can follow back — a section, a parent record. */
interface RecordHeaderCrumb {
    label: React$1.ReactNode;
    href?: string;
    onClick?: () => void;
}
interface RecordHeaderProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /**
     * The record's state, as the dot on the left. Omit for a record that has no
     * state of its own — a catalogue entry, a draft being edited.
     */
    tone?: StatusDotProps["tone"];
    /**
     * The icon of the section the record lives in — the same icon its `leftNav`
     * item shows — drawn in a tinted tile before the crumbs. It says *what kind
     * of thing* this is without a kind label.
     */
    icon?: React$1.ReactNode;
    /** The tile's tint, from the colour tokens. `primary` by default. */
    iconTone?: "primary" | "info" | "success" | "warning" | "muted";
    /**
     * The record and its parents, outermost first. The **last** crumb is the
     * record this surface is about and is set solid; the ones before it are the
     * path to it and are muted.
     *
     * One crumb is the normal case — a run, a plan. Two is a child: `a run › the
     * task inside it`. A crumb given as `{ label, href | onClick }` is a link
     * back — `Agents › Fare Analyst` — and the trail becomes a breadcrumb.
     */
    crumbs: (React$1.ReactNode | RecordHeaderCrumb)[];
    /** What is true about it — a `<BoundChip>`, a status `<Badge>`, a kind. */
    chips?: React$1.ReactNode;
    /** What you can do to it — prev/next, a view switch, buttons, a `…` menu. */
    actions?: React$1.ReactNode;
    /**
     * The bar's height, on the control scale — a bar is as tall as a control of
     * its size. `lg` (40px at a 13px root) tops a page or a board; `md`
     * (32px) tops a panel or a drawer, level with a `PanelBox` header. Either
     * holds `sm` chips and buttons.
     */
    size?: "md" | "lg";
    /**
     * How the crumbs read. `record` sets them mono — they are identifiers, a run
     * id, a task key. `page` sets them in the UI face, the last as the page's
     * title — the head of a detail page whose crumbs are names, not ids.
     */
    variant?: "record" | "page";
}
/**
 * Which record you are looking at, across the top of the surface showing it.
 *
 * A run board, a step board, a plan, a draft — every one of them opens
 * with this line, so a reader who followed a link knows what they are reading
 * before they read any of it.
 *
 * It is **not** a `ContextBar`. That is the `sm` bar under a panel and describes the
 * *view* — counts, a keyboard hint, a tab-shaped switch. This is above the
 * content and names the *record*, which is why the crumbs are mono by default:
 * they are identifiers, not prose.
 *
 * The head of a detail page is the same line in `variant="page"`: the
 * section's `icon` in a tile, the section as a link back, then the record's
 * name as the title, its chips and its acts — one row, no second line.
 *
 * Usage::
 *
 *   <RecordHeader
 *     variant="page"
 *     icon={<Bot />}
 *     crumbs={[{ label: "Agents", onClick: openAgents }, "Fare Analyst"]}
 *     chips={<Badge variant="outline" size="sm">v4</Badge>}
 *     actions={<Button size="sm">Run</Button>}
 *   />
 */
declare const RecordHeader: React$1.ForwardRefExoticComponent<RecordHeaderProps & React$1.RefAttributes<HTMLDivElement>>;

interface RecordPagerProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** Where the reader is — `step 7 of 9`. */
    position?: React$1.ReactNode;
    onPrevious?: () => void;
    onNext?: () => void;
    /** What the two controls are called. The defaults name the *record*, not the direction. */
    previousLabel?: string;
    nextLabel?: string;
}
/**
 * The record before this one, and the one after.
 *
 * A step opened from a run's trace is one of nine, and the reader almost always
 * wants the next one — so walking the run costs two keystrokes rather than a
 * return to the list and a second drill-in.
 *
 * **Both controls carry a name.** An icon-only button with no accessible name
 * is a control a screen reader announces as "button", which is the one thing a
 * pager must not be; `previousLabel` and `nextLabel` name the record, so it
 * reads *previous step* rather than *left*.
 *
 * At either end the control is **disabled, not hidden**: a pager that loses a
 * button at the edges moves the other one under the reader's cursor.
 */
declare const RecordPager: React$1.ForwardRefExoticComponent<RecordPagerProps & React$1.RefAttributes<HTMLDivElement>>;

interface RedactedValueProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    /** The level it was sent at. */
    level: FieldLevel;
    /** The field's name: `phone`. Shown for Metadata only, where the name is all that goes. */
    field: string;
    /** The field's kind: `string`, `date`. Shown for Metadata only. */
    type?: string;
    /** The value as stored. Shown only for Readable. */
    value?: React$1.ReactNode;
    /** The stand-in sent for a Masked value: `PERSON_1`. */
    token?: string;
    /** What Hidden reads as; `not sent, not even its name` by default. */
    hiddenText?: React$1.ReactNode;
}
/**
 * A value exactly as an LLM or a tool received it, at its level:
 *
 * - **Readable** — the value as stored.
 * - **Masked** — the stand-in sent in its place (`PERSON_1`).
 * - **Metadata only** — the field's name and kind (`phone: string`), never a value.
 * - **Hidden** and **Sealed** — nothing at all, not even its name.
 *
 * Monospace for what was sent, so it reads as the wire, not as prose; Hidden is
 * muted prose because nothing went. The level's badge sits beside it, as an
 * {@link AccessLevelBadge}, where the caller lays it out.
 */
declare const RedactedValue: React$1.ForwardRefExoticComponent<RedactedValueProps & React$1.RefAttributes<HTMLSpanElement>>;

interface RefusalCardProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /**
     * Which bound refused it, as a short label — `refused · the agent's
     * guardrail`. The bound is the point: it says whom to ask.
     */
    label?: React$1.ReactNode;
    /**
     * What was refused and why, in one or two sentences — *This ask was not run.
     * In Everything, decide is cast to … and … does not allow it.*
     */
    children?: React$1.ReactNode;
    /** The way round it — another world, another agent, a person to ask. */
    remedy?: React$1.ReactNode;
}
/**
 * A bound refused the work **before it ran**.
 *
 * Not a cannot-answer and not a failure, and its own component for the same
 * reason those are (DS8): nothing was read, so there is nothing the graph does
 * not hold; nothing broke, so there is no fault to diagnose. A rule said no,
 * and the card names the rule's side so the reader knows whose rule to change.
 *
 * Tinted with the destructive token, because the reader has to act before
 * anything happens — but no citation strip and no retry, since running it again
 * under the same bounds would be refused again.
 */
declare const RefusalCard: React$1.ForwardRefExoticComponent<RefusalCardProps & React$1.RefAttributes<HTMLDivElement>>;

interface RepairNoteProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** What was wrong — `unknown property Theme.velocity5d`. */
    from: React$1.ReactNode;
    /** What it became — `Theme.velocity_5d`. */
    to: React$1.ReactNode;
}
/**
 * The query went back once, carrying its error, and came back correct.
 *
 * One of the four run outcomes (DS8). It renders **on the step that repaired
 * it**, never as a message in the thread — a repair is a detail of how the
 * answer was reached, not something asked of the reader. Promoting it to a card
 * would make a successful run look like a problem.
 */
declare const RepairNote: React$1.ForwardRefExoticComponent<RepairNoteProps & React$1.RefAttributes<HTMLDivElement>>;

interface RetryNoteProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** Which attempt this is — `retry 1 of 2`. */
    attempt?: React$1.ReactNode;
    /** What happened, in time — `no response in 2.0s; the second returned in 0.6s`. */
    children?: React$1.ReactNode;
}
/**
 * The database was slow, not wrong.
 *
 * One of the four run outcomes (DS8), and like a repair it renders on its step
 * rather than as a card. Transient: nothing is asked of the reader, because it
 * is already retrying — visibly — and the answer still arrives.
 *
 * Separate from `RepairNote` on purpose. A retry means *the same query, again*;
 * a repair means *a different query*. Collapsing them into one component with a
 * `reason` prop would lose the only distinction that matters to the reader.
 */
declare const RetryNote: React$1.ForwardRefExoticComponent<RetryNoteProps & React$1.RefAttributes<HTMLDivElement>>;

interface RichSelectOption {
    /** Stable key used as the selection value. */
    value: string;
    /** Rich primary content — string or JSX. */
    label: React$1.ReactNode;
    /** Secondary line shown muted under the label. */
    description?: React$1.ReactNode;
    /** Lucide glyph or any component accepting `{ size }`. */
    icon?: React$1.ElementType;
    /** Trailing content (e.g. a count or status badge), pushed to the right. */
    badge?: React$1.ReactNode;
    disabled?: boolean;
    /**
     * Why a disabled option cannot be picked, shown under it in the warning
     * tone. A greyed-out row with no reason is a refusal nobody can act on.
     */
    disabledReason?: React$1.ReactNode;
}
/**
 * An on/off setting beside the choice — *Next ask only* on a world picker. It
 * is not an option: it scopes the choice, so it sits below the options and
 * toggling it keeps the menu open.
 */
interface RichSelectToggle {
    id: string;
    label: React$1.ReactNode;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
}
/**
 * Something to do rather than something to pick — *Manage worlds…*. It sits
 * last, below a separator, so it is never mistaken for a value.
 */
interface RichSelectAction {
    id: string;
    label: React$1.ReactNode;
    icon?: React$1.ElementType;
    onSelect: () => void;
}
interface RichSelectProps {
    options: RichSelectOption[];
    /** `string` in single mode, `string[]` in multi mode. */
    value: string | string[];
    /** Fired with the new selection — mirrors the mode of {@link value}. */
    onChange: (value: string | string[]) => void;
    /** Enable multi-select (checkboxes). Default `false` (radio). */
    multiple?: boolean;
    /** Menu heading and default trigger prefix. */
    label?: string;
    /** Trigger content when nothing is selected. */
    placeholder?: React$1.ReactNode;
    /** Full custom row JSX. Overrides the default row layout. */
    renderOption?: (option: RichSelectOption, state: {
        selected: boolean;
    }) => React$1.ReactNode;
    /** Full custom trigger JSX for the current selection. Overrides the default. */
    renderValue?: (selected: RichSelectOption[]) => React$1.ReactNode;
    /** Menu alignment relative to the trigger. Default `'start'`. */
    align?: "start" | "center" | "end";
    /**
     * Side the menu opens toward, relative to the trigger. Default `'bottom'`.
     * Use `'top'` when the trigger sits in a footer so options open upward.
     * Radix still flips on collision if the chosen side lacks space.
     */
    side?: "top" | "right" | "bottom" | "left";
    /** Gap in px between the trigger and the menu. Default `4`. */
    sideOffset?: number;
    /**
     * `field` (default) is an outlined control for a form. `inline` is the
     * borderless, compact trigger a toolbar uses — every control in a chat
     * composer is one, so the ask kind and the world read as one row.
     */
    appearance?: "field" | "inline";
    /** Glyph before the selected value on the trigger — a globe for a world. */
    triggerIcon?: React$1.ElementType;
    /**
     * The trigger's end glyph. `down` (default) is a choice among values. `up-down`
     * is a switch of where the reader is — a Graph, a World — so a picker that
     * moves the page reads differently from one that fills a field.
     */
    chevron?: "down" | "up-down";
    /** A short tag after the value on the trigger — `next ask only`. */
    triggerTag?: React$1.ReactNode;
    /** Settings that scope the choice; rendered below the options. */
    toggles?: RichSelectToggle[];
    /** Acts, not values; rendered last. */
    actions?: RichSelectAction[];
    /**
     * The trigger's accessible name — *Ask kind*, *World*. An inline trigger
     * shows only the current value, which names the choice made, not the control.
     */
    triggerAriaLabel?: string;
    /** Trigger tooltip content; omit to disable the tooltip. */
    tooltip?: React$1.ReactNode;
    /** Side the trigger tooltip is placed on. Default `'top'`. */
    tooltipSide?: "top" | "right" | "bottom" | "left";
    disabled?: boolean;
    /** Class merged onto the trigger Button. */
    triggerClassName?: string;
    /** Class merged onto the dropdown content. */
    contentClassName?: string;
    /** Alias of {@link triggerClassName} for ergonomics. */
    className?: string;
}
/**
 * A `<select>` replacement built on {@link DropdownMenu}. Each option carries
 * rich content (`label`, `description`, `icon`, `badge`) and both the rows and
 * the trigger are fully customizable via `renderOption` / `renderValue`.
 * Supports single (radio) and multi (checkbox) selection via `multiple`.
 *
 * Beyond the choice it can carry **toggles** that scope it and **actions**
 * below it, and an `inline` trigger for toolbars — which is what lets every
 * control in a chat composer (ask kind, query language, world, timeout) be the
 * same component rather than a `Select` beside a hand-rolled menu.
 */
declare function RichSelect({ options, value, onChange, multiple, label, placeholder, renderOption, renderValue, align, side, sideOffset, tooltip, tooltipSide, disabled, appearance, triggerIcon: TriggerIcon, chevron, triggerTag, triggerAriaLabel, toggles, actions, triggerClassName, contentClassName, className, }: RichSelectProps): React$1.JSX.Element;

/** A tag's colour: what the state means. */
type ResourceTagTone = "muted" | "info" | "success" | "warning" | "destructive";
interface ResourceTag {
    /** `Private`, `Cloud`, `sees nothing`. */
    label: React$1.ReactNode;
    tone?: ResourceTagTone;
}
interface ResourceChipProps extends Omit<React$1.HTMLAttributes<HTMLElement>, "children"> {
    /** A 12px lucide icon or a `BrandMark`: what kind of thing this is at a glance. */
    icon?: React$1.ReactNode;
    name: React$1.ReactNode;
    /** One muted word after the name: `LLM provider`, `MCP server`, `job`, `cap`. */
    kind?: React$1.ReactNode;
    /** Its state, in a segment at the chip's end: Private, Cloud, sees nothing. */
    tag?: ResourceTag;
    /** Drawn faint: it sees nothing, or is not in play. */
    muted?: boolean;
    /** Opens it. Given, the chip is a button. */
    onOpen?: () => void;
}
/**
 * A thing a rule names — a policy, an LLM provider, an MCP server — as a 22px
 * chip: its icon, its name, a muted word for its kind and an optional tag.
 *
 * Identity, like {@link AgentChip}, so it takes no tone of its own; the state
 * of the thing (Private or Cloud, sees nothing) goes in `tag`, a segment ruled
 * off at the chip's end in the state's colour, so it reads as a status beside
 * the name instead of colouring it. The name is the last thing to truncate.
 * With `onOpen` it is a button that opens the thing.
 */
declare const ResourceChip: React$1.ForwardRefExoticComponent<ResourceChipProps & React$1.RefAttributes<HTMLElement>>;

/** A slice along the axes the matched model **declared**. */
interface RuleSelect {
    time?: {
        axis: string;
        from?: string;
        to?: string;
    };
    geo?: {
        axis: string;
        vocab?: string;
        in: string[];
    };
    dims?: Record<string, string[]>;
}
/**
 * What a published model version says may be narrowed.
 *
 * Empty is the default and means *nothing is selectable* — the model can still
 * be allowed or denied whole, it simply cannot be sliced. Nothing is inferred
 * from a property's name or type, because that would make *which rows did this
 * run see* depend on a guess.
 */
interface DeclaredAxes {
    time?: {
        property: string;
    };
    geo?: {
        property: string;
        vocab?: string;
    };
    dims?: string[];
}
interface SliceLine {
    /** `time` · `geo` · a dimension's own name. */
    axisKind: string;
    text: string;
    /** The model declared no such axis — this slice would be refused at save. */
    undeclared?: boolean;
}
/**
 * One slice, as lines, with **the axis always named**.
 *
 * `time 2026-01-01 → 2026-06-30 · axis signed_at`. The axis is never implied: a
 * model declares which property carries valid time, two models in one Graph
 * declare different ones, and *which rows did this run see* must not depend on
 * the reader guessing which was used.
 *
 * When `declared` is given, a slice along an axis the model never declared is
 * marked — that is the refusal the authoring form has to show before a save,
 * naming the model **and** the axis.
 */
declare function describeSlice(select: RuleSelect, declared?: DeclaredAxes): SliceLine[];
interface SliceSummaryProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    select?: RuleSelect;
    /**
     * The matched model version's declared axes. Given, the summary can mark a
     * slice the model cannot support; omitted, it states the slice and claims
     * nothing about whether it is legal.
     */
    declaredAxes?: DeclaredAxes;
    /** Which model is being sliced — named in the undeclared-axis refusal. */
    modelLabel?: string;
    /** `line` sits under a `RuleRow`; `block` stands alone on W3 and R2. */
    variant?: "line" | "block";
}
/**
 * What a rule narrows to, stated so the axis is never in doubt.
 *
 * **The axis is always named.** See {@link describeSlice} — this is the one
 * rule the component exists to hold, and it is why a slice is a component
 * rather than a template string at each call site.
 *
 * **An undeclared axis is shown, not hidden.** A lens asking for an axis a
 * model never declared is refused at save naming the model and the axis, so the
 * form has to render the illegal state on the way to being told about it.
 * Silently dropping the line would make the refusal arrive from nowhere.
 *
 * `variant="line"` is what a `RuleRow` renders — the same description, so the
 * two never drift into two accounts of one slice.
 */
declare const SliceSummary: React$1.ForwardRefExoticComponent<SliceSummaryProps & React$1.RefAttributes<HTMLDivElement>>;

/** Which properties of the matched participant survive into the answer. */
interface RuleProperties {
    /**
     * Excluded by name. Exclusion is the only form: an allow-list of properties
     * would silently drop a property added to the model later, which is the kind
     * of bound that stops applying without anybody editing it.
     */
    exclude?: string[];
}
/** What may accompany a crossing to this destination. */
interface RuleEgress {
    may_send: string[];
}

interface RuleRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** The address pattern this rule matches — `graph_data/model/Deals@*`. */
    match: string;
    /** `true` allows, `false` denies. Deny wins at any specificity. */
    allow: boolean;
    properties?: RuleProperties;
    select?: RuleSelect;
    egress?: RuleEgress;
    /**
     * The row is being read rather than authored. Read-only rows lose the hover
     * affordance, so a guardrail somebody cannot edit does not look pressable.
     */
    readOnly?: boolean;
}
/**
 * One rule, read as a sentence: what it matches, whether it allows, and what it
 * narrows.
 *
 * It is the unit of a `LayerSection`, so a lens reads as five bands of these
 * rather than a table of five columns most of which are empty — a rule that
 * slices carries a select line, one that does not carries nothing.
 *
 * **Deny is the loud one.** An allow is the ordinary state and sits muted; a
 * deny takes the destructive token, because [deny wins at any specificity] and
 * a reader scanning a long lens for *what is shut* should find it without
 * reading every row.
 *
 * The sub-lines are facts about the match, so they hang under it and inherit
 * its indent rather than becoming columns. A row with none of them is one line
 * tall, which is what most rows are.
 */
declare const RuleRow: React$1.ForwardRefExoticComponent<RuleRowProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * How a run or a step ended, as the engine writes it — **suggestions, not a
 * limit.** An unknown status still renders: it says its own name, in the
 * neutral.
 */
type KnownRunStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled" | "cannot_answer" | "awaiting_approval" | "awaiting_input" | "partial" | "skipped" | "held" | "purged";
type RunStatus = KnownRunStatus | (string & {});
/**
 * Which tone each status is read in.
 *
 * The kit owns this map where it does **not** own a layer's or a bound's
 * colour, and the difference is real: a layer is a product's vocabulary, while
 * *finished · finished but look at it · failed · not started* is the same small
 * set of states every surface in the system already draws with `StatusDot`. Two
 * maps for one idea is how a journal row and its own pagehead come to disagree.
 *
 * **`succeeded` and `cannot_answer` are deliberately different tones.** The
 * machinery succeeded; the reading is that the graph cannot answer inside this
 * world. A run that says both in one green word would be hiding the only fact
 * the reader needs ([SR53]).
 */
declare const TONE: Record<string, StatusDotProps["tone"]>;
interface RunStatusTextProps extends Omit<React$1.HTMLAttributes<HTMLSpanElement>, "children"> {
    status: RunStatus;
    /** Overrides the tone {@link RunStatus} resolves to. */
    tone?: StatusDotProps["tone"];
    /** Draw the dot before the word. Off in a table cell, on in a row. */
    dot?: boolean;
    /** What to call it, when the engine's own word is not what this surface says. */
    label?: React$1.ReactNode;
}
/**
 * A run's outcome, in its tone and in the engine's own word.
 *
 * `succeeded` · `running` · `cannot_answer` · `awaiting_approval` — written as
 * the record writes them, underscores and all, because these are the values a
 * reader filters on and quotes into a support thread. Prettifying them here
 * would mean the word on screen is not the word in the API.
 *
 * The word is always present, so colour is never the only carrier of the state.
 */
declare const RunStatusText: React$1.ForwardRefExoticComponent<RunStatusTextProps & React$1.RefAttributes<HTMLSpanElement>>;
/**
 * Which glyph each status is drawn with, where the word is not beside it.
 *
 * The shape is the point: every state a reader acts on differently gets its own
 * — done, broken, moving, not started, **waiting on you**, could not answer,
 * answered in part, stopped. An unknown status reads as not started.
 */
declare const ICON: Record<string, StatusIconState>;

interface RunRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
    status: RunStatus;
    /** Overrides the glyph the status resolves to — `partial` on a run that succeeded. */
    state?: StatusIconState;
    kind?: RunKind;
    /**
     * What it was about, in the words it was opened with — the question as typed,
     * the query text, the dataset loaded. **Line one**, because it is what a
     * reader scans the journal for.
     */
    title: React$1.ReactNode;
    /** The title is a query, not a sentence — drawn mono. */
    titleMono?: boolean;
    /**
     * The run's address — the last eight characters of its uuid, mono.
     *
     * **First on line two.** A row a reader cannot quote into a log line, a
     * support thread or `GET …/runs/{id}` has made them drill in to find out what
     * they are looking at.
     */
    address?: React$1.ReactNode;
    /** After the address — `nl-query@5 · 2m 51s · 21.4k · 9/9 · 4 mins ago`. */
    meta?: React$1.ReactNode;
    /** Hard right — a badge, a count, an outcome. */
    aside?: React$1.ReactNode;
    /** A child run sits under the step that spawned it, indented — never a sibling. */
    depth?: number;
    selected?: boolean;
    onSelect?: () => void;
}
/**
 * One run in the journal.
 *
 * Every execution in a Graph is one of these — a question answered, a dataset
 * loaded, a stitch committed, an enrichment gated on a person — because they
 * are one record walked by one interpreter. **There is no row type per kind**
 * and no panel per kind: the kind is a chip and a filter value, which is what
 * keeps one journal from becoming four lists that drift apart.
 *
 * Line one is what it was about; line two is the id, then what it spent. The
 * status is a glyph in the leading slot and **not a word** — the shape carries
 * it, so the badge's column goes back to the prompt.
 *
 * With `onSelect` the whole row is one button, so the accessible name is the
 * whole row — the id, the kind and the summary in one string, which is exactly
 * what a reader driving this from the keyboard needs to hear.
 */
declare const RunRow: React$1.ForwardRefExoticComponent<RunRowProps & React$1.RefAttributes<HTMLDivElement>>;

interface ScopeLineChoice {
    value: string;
    label: React$1.ReactNode;
    /** At the right of the choice, in mono — `188`, `2 of 3`. */
    detail?: React$1.ReactNode;
}
/** A part with more to say than its text. */
interface ScopeLinePart {
    text: React$1.ReactNode;
    /**
     * `changed` — this part differs from the question it was carried from;
     * `stale` — the data behind it is late.
     */
    mark?: "changed" | "stale";
    /** What the part can be changed to. Opening the part lists them under the line. */
    choices?: ScopeLineChoice[];
}
interface ScopeLineProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onChange"> {
    /** What the figure covers, in order — period, comparison, filters, population, freshness. */
    parts: (React$1.ReactNode | ScopeLinePart)[];
    /**
     * Makes the text parts editable in place: click one, type, `Enter` to send
     * the new value, `Escape` or leaving it to keep the old one. Called only
     * when the value changed.
     */
    onPartChange?: (index: number, value: string) => void;
    /**
     * Parts that stay as stated even when the rest can be edited — the data's
     * freshness is a fact about the load, not a choice of the analyst's.
     */
    fixedParts?: number[];
    /** The part whose choices are showing. Controlled; see `defaultOpenPart`. */
    openPart?: number | null;
    /** The part whose choices show at first, uncontrolled. */
    defaultOpenPart?: number;
    onOpenPartChange?: (index: number | null) => void;
    /** A line under the scope — `Click any part to change it and re-run`. */
    note?: React$1.ReactNode;
    /** `warning` when the note is about late data. */
    noteTone?: "muted" | "warning";
    /**
     * No box, and nothing wasted on its outside: only the rules between parts
     * are drawn, and the first part sits flush with the text around the strip.
     * For a scope inside a card or an answer, whose edge already frames it.
     */
    seamless?: boolean;
}
/**
 * What an answer covers, stated in one strip: `Q3 2026 · vs Q2 · Stores,
 * Online · 214 stores · as of 06:00`.
 *
 * Every analytic answer carries one, above its figures, so a number is never
 * read without the period and population it was computed over. The parts are
 * exactly as applied — the filters the query ran with, not the ones asked for.
 *
 * With `onPartChange` the scope is also where it is changed: a part is edited
 * where it is read, rather than by asking the question again.
 */
declare const ScopeLine: React$1.ForwardRefExoticComponent<ScopeLineProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * A search sheet that opens on the reader's recent work and finds the rest by name:
 * a large input, a row of filters, cards to jump back in, results in groups with a
 * preview beside them, and the keys at the foot. It knows nothing of what it searches:
 * the host fetches, filters, ranks and counts, and the list never filters on its own.
 *
 *     <SearchDialog open={open} onOpenChange={setOpen} value={active} onValueChange={setActive}>
 *       <SearchDialogInput value={q} onValueChange={setQ} chip={kind && { label: "Boards" }} onChipRemove={clear} />
 *       <SearchFilters items={filters} value={kind} onValueChange={setKind} />
 *       <SearchList header={<SearchCards heading="Jump back in" items={recent.slice(0, 4)} onSelect={open} />}
 *                   preview={<SearchPreview title="Hub routes" detail="Board · airways" />}>
 *         <SearchGroup heading="Recent">
 *           <SearchItem value="board:1" icon={LayoutGrid} title="Hub routes" detail="Board · airways" meta="4m" onSelect={open} />
 *         </SearchGroup>
 *       </SearchList>
 *       <SearchFooter hints={[{ keys: ["↵"], label: "Open" }]} />
 *     </SearchDialog>
 *
 * ↑ and ↓ move through the cards and the rows in order; ↑ from the first reaches the
 * filters, where ← and → pick one and ↓ returns to the input.
 *
 * It is the plain layer: it knows no shortcut beyond that. Tab, 1–4, ⌘↵, ⌘D and the rest are
 * `SearchPalette`'s, which is built on these pieces.
 */
interface SearchDialogProps {
    open: boolean;
    /** `false` when Escape or the overlay closes it. */
    onOpenChange: (open: boolean) => void;
    /** The highlighted card or row, by its `value`; the host draws its preview. */
    value?: string;
    onValueChange?: (value: string) => void;
    /** Read to screen readers as the dialog's name. */
    label?: string;
    /** Every key pressed inside, before the sheet's own handling: a layer above adds shortcuts here. */
    onKeyDown?: (e: React$1.KeyboardEvent<HTMLDivElement>) => void;
    /** Every click inside, first: a layer above reads the modifier keys held. */
    onClickCapture?: (e: React$1.MouseEvent<HTMLDivElement>) => void;
    /** On the sheet: its width, its place. */
    className?: string;
    children: React$1.ReactNode;
}
declare function SearchDialog({ open, onOpenChange, value, onValueChange, label, onKeyDown: onKey, onClickCapture, className, children, }: SearchDialogProps): React$1.JSX.Element;
/** A filter shown as a chip in the input: the kind the search is narrowed to. */
interface SearchChip {
    label: string;
    /** A lucide icon (or any component), drawn at 12px before the label. */
    icon?: React$1.ElementType;
}
interface SearchDialogInputProps {
    value: string;
    /** Receives the raw string. */
    onValueChange: (value: string) => void;
    placeholder?: string;
    chip?: SearchChip | null;
    /** The chip's × was pressed, or ⌫ in an empty input. */
    onChipRemove?: () => void;
    /** After the input: a scope picker, say. An `esc` hint is always last. */
    trailing?: React$1.ReactNode;
}
declare function SearchDialogInput({ value, onValueChange, placeholder, chip, onChipRemove, trailing, }: SearchDialogInputProps): React$1.JSX.Element;
interface SearchScopeProps {
    /** What the search covers: `In airways`. */
    label: React$1.ReactNode;
    /** Opens the host's picker for another scope. Leave it out for a fixed scope. */
    onClick?: () => void;
}
/**
 * The scope chip at the right of the input: where the search looks (`In airways ▾`). Pass it to
 * `SearchDialogInput`'s `trailing`, or to `SearchPalette`'s `scope`.
 */
declare function SearchScope({ label, onClick }: SearchScopeProps): React$1.JSX.Element;
/** One filter: a kind of thing to search. */
interface SearchFilterItem {
    value: string;
    label: string;
    /** How many results this kind has for the typed text; drawn beside the label. */
    count?: number;
    /** The text that picks it when typed at the start (`b:`); drawn when there is no count. */
    prefix?: string;
    /** Drawn in the input's chip when this filter is the one chosen. */
    icon?: React$1.ElementType;
}
/**
 * Reads a filter prefix typed at the start of the input: `b: hub` is the filter whose `prefix`
 * is `b:`, with `hub` left to search. `null` when the text starts with no known prefix.
 */
declare function readSearchPrefix(text: string, items: SearchFilterItem[]): {
    filter: string;
    query: string;
} | null;
interface SearchFiltersProps {
    items: SearchFilterItem[];
    value: string;
    onValueChange: (value: string) => void;
}
/** The row of filters under the input; ← → move between them, ↓ returns to the input. */
declare function SearchFilters({ items, value, onValueChange }: SearchFiltersProps): React$1.JSX.Element;
interface SearchListProps {
    /** Above the groups, the full width: the cards to jump back in. */
    header?: React$1.ReactNode;
    /** Beside the groups, the list's full height: the highlighted item's preview, kept in view as the list scrolls. Hidden on a narrow screen. */
    preview?: React$1.ReactNode;
    /** Shown when there are no groups to show. */
    empty?: React$1.ReactNode;
    children?: React$1.ReactNode;
}
/** The scrolling list: the cards, then the groups with the preview beside them. */
declare function SearchList({ header, preview, empty, children }: SearchListProps): React$1.JSX.Element;
/** A card: one place to jump back to. */
interface SearchCard {
    value: string;
    title: string;
    icon?: React$1.ElementType;
    /** A CSS colour for the icon: a type's data hue. */
    color?: string;
    /** What it is and where: `Board · airways`. */
    detail?: string;
    /** When: `4 min ago`. */
    meta?: string;
    /** Its key: `1`. */
    shortcut?: string;
}
interface SearchCardsProps {
    heading?: React$1.ReactNode;
    /** On the heading's right: `1–4`. */
    aside?: React$1.ReactNode;
    items: SearchCard[];
    onSelect: (value: string) => void;
}
/** A row of cards, four across (two on a narrow screen), moved through like rows. */
declare function SearchCards({ heading, aside, items, onSelect }: SearchCardsProps): React$1.JSX.Element | null;
/** One suggestion: a thing to do next, drawn as a chip. */
interface SearchSuggestion {
    value: string;
    title: string;
    icon?: React$1.ElementType;
    /** A CSS colour for the icon. */
    color?: string;
    disabled?: boolean;
}
interface SearchSuggestedProps {
    heading: React$1.ReactNode;
    items: SearchSuggestion[];
    onSelect: (value: string) => void;
}
/** Suggested actions as one wrapping row of chips, moved through like rows. */
declare function SearchSuggested({ heading, items, onSelect }: SearchSuggestedProps): React$1.JSX.Element | null;
interface SearchGroupProps {
    heading: React$1.ReactNode;
    /** On the heading's right. */
    aside?: React$1.ReactNode;
    children: React$1.ReactNode;
}
declare function SearchGroup({ heading, aside, children }: SearchGroupProps): React$1.JSX.Element;
interface SearchItemProps {
    value: string;
    title: string;
    icon?: React$1.ElementType;
    /** A CSS colour for the icon: a type's data hue. */
    color?: string;
    /** The typed text, drawn bold wherever it is in ``title``. */
    match?: string;
    /** What it is and where: `Node type · airways › Air travel`. */
    detail?: string;
    /** At the end: `4m`, a count. */
    meta?: React$1.ReactNode;
    /** A key hint at the end: `⌘J`. */
    shortcut?: string;
    /** The Top hit: taller, a larger icon. */
    top?: boolean;
    disabled?: boolean;
    onSelect: (value: string) => void;
}
declare function SearchItem({ value, title, icon, color, match, detail, meta, shortcut, top, disabled, onSelect, }: SearchItemProps): React$1.JSX.Element;
interface SearchPreviewProps {
    title: React$1.ReactNode;
    icon?: React$1.ElementType;
    color?: string;
    /** Under the title: what it is and where. */
    detail?: React$1.ReactNode;
    /** The facts: a `PropertyList`, badges. */
    children?: React$1.ReactNode;
    /** At the foot: Open, New tab. */
    actions?: React$1.ReactNode;
}
/** The highlighted item, beside the list. */
declare function SearchPreview({ title, icon: Icon, color, detail, children, actions }: SearchPreviewProps): React$1.JSX.Element;
/** One key hint: the keys, then what they do. */
interface SearchHint {
    keys: string[];
    label: string;
    /** Keys drawn after the label: `from the first row: the filter row, then ← →`. */
    then?: string[];
}
interface SearchFooterProps {
    hints: SearchHint[];
    /** At the right: `14 results`. */
    aside?: React$1.ReactNode;
}
declare function SearchFooter({ hints, aside }: SearchFooterProps): React$1.JSX.Element;

/**
 * The search sheet with its shortcuts: `SearchDialog` and its pieces, wired. The host passes data
 * and callbacks; the palette owns every key and writes its own footer from what is switched on.
 *
 *     <SearchPalette open={open} onOpenChange={setOpen}
 *       query={q} onQueryChange={setQ}
 *       filters={filters} filter={kind} onFilterChange={setKind}
 *       cards={recent} groups={groups} preview={<SearchPreview … />}
 *       onSelect={(value, { newTab }) => go(value, newTab)} onPin={pin} />
 *
 * | Key                | Does                                              | Shown when            |
 * |--------------------|---------------------------------------------------|-----------------------|
 * | Tab · Shift+Tab    | the next or previous filter, from the input       | never (the filter row is on screen) |
 * | 1–9                | chooses that card, while nothing is typed         | there are cards       |
 * | ← →                | moves between the cards                           | never (Move shows ↑ ↓) |
 * | ⌘↵ · ⌘-click       | chooses with `newTab`                             | always, except the resting footer (nothing typed, cards shown) |
 * | ⌘D                 | `onPin` with the highlighted `value`              | `onPin` is passed, and no text is typed |
 * | `b:` typed first   | the filter whose `prefix` is `b:`                 | a filter has a prefix |
 * | ⌫ in an empty input| clears the filter                                 | a filter is chosen    |
 *
 * With text typed and no filter chosen the footer shows only `↵ Open` and `⌘↵ New tab`.
 *
 * Want no shortcuts, or different ones? Build on `SearchDialog` and its pieces instead.
 */
/** A row of a group: a `SearchItem` without its `onSelect`, which the palette owns. */
interface SearchPaletteRow {
    value: string;
    title: string;
    icon?: React$1.ElementType;
    color?: string;
    detail?: string;
    meta?: React$1.ReactNode;
    /** The Top hit: taller, a larger icon. */
    top?: boolean;
    disabled?: boolean;
}
interface SearchPaletteGroup {
    heading: string;
    items: SearchPaletteRow[];
    /** On the heading's right: `Sort: Recent ▾`. */
    aside?: React$1.ReactNode;
    /** A line under the heading, for a group with nothing in it yet: `Pages you open show here.` */
    note?: React$1.ReactNode;
}
/** The Suggested row: things to do next, drawn as one row of chips above the groups. */
interface SearchPaletteSuggested {
    heading: React$1.ReactNode;
    items: SearchSuggestion[];
}
interface SearchPaletteProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Read to screen readers as the sheet's name. */
    label?: string;
    className?: string;
    /** The typed text, without any filter prefix. */
    query: string;
    onQueryChange: (query: string) => void;
    placeholder?: string;
    /** The first is the unfiltered one (`All`); choosing any other shows its chip in the input. */
    filters: SearchFilterItem[];
    filter: string;
    onFilterChange: (filter: string) => void;
    /** Jump back in: the first nine take the keys 1–9. */
    cards?: SearchCard[];
    cardsHeading?: React$1.ReactNode;
    /** On the cards' heading, right: `1–4 while nothing is typed`. Default: the number keys and when they work. */
    cardsAside?: React$1.ReactNode;
    /** Where the search looks, at the input's right: `<SearchScope label="In airways" onClick={…} />`, or any node. */
    scope?: React$1.ReactNode;
    /** Suggested actions as one row of chips, between the cards and the groups. Chosen through `onSelect`. */
    suggested?: SearchPaletteSuggested;
    groups: SearchPaletteGroup[];
    /** Drawn when no group has a row. */
    empty?: React$1.ReactNode;
    /** The highlighted row's preview: a `SearchPreview`. */
    preview?: React$1.ReactNode;
    /** The highlighted card or row, by its `value`; leave both out if the host draws no preview. */
    value?: string;
    onValueChange?: (value: string) => void;
    /** A card or row was chosen; `newTab` when ⌘ or Ctrl was held. */
    onSelect: (value: string, how: {
        newTab: boolean;
    }) => void;
    /**
     * Pass it to switch ⌘D on and show its hint. Return `false` for a row that cannot be pinned,
     * and ⌘D is left to the browser.
     */
    onPin?: (value: string) => void | boolean;
    /** Hints of the host's own, after the palette's: `b:` Boards only. */
    hints?: SearchHint[];
    /** At the footer's right: `14 results`. */
    aside?: React$1.ReactNode;
}
declare function SearchPalette({ open, onOpenChange, label, className, query, onQueryChange, placeholder, filters, filter, onFilterChange, cards, cardsHeading, cardsAside, scope, suggested, groups, empty, preview, value, onValueChange, onSelect, onPin, hints, aside, }: SearchPaletteProps): React$1.JSX.Element;

/**
 * The control scale: `sm` (26px) is the application field — a search box
 * docked in a panel header or a table toolbar; `default` (32px) a standalone
 * form; `lg` (40px) a page. Size is height only: every size reads at the root,
 * the size of the rows being searched.
 *
 * Named `inputSize` for the same reason `Input` is: `size` is already an
 * `<input>` attribute meaning "how many characters wide".
 */
type SearchInputSize = 'sm' | 'default' | 'lg';
interface SearchInputProps extends Omit<React__default.ComponentProps<'input'>, 'value' | 'onChange' | 'size' | 'type'> {
    /** Sits on the box around the field — its width, its place in a row. */
    className?: string;
    value: string;
    /** Receives the raw string, not the event — a search box has one value. */
    onChange: (value: string) => void;
    inputSize?: SearchInputSize;
    /**
     * A clear button at the end of the field while it holds text, and Escape
     * clears it too; both send `onChange("")`. On by default.
     */
    clearable?: boolean;
    /** The clear button's glyph — yours, at 14px. Default: a plain cross. */
    clearIcon?: React__default.ReactNode;
    /** The clear button's accessible name. */
    clearLabel?: string;
}
declare const SearchInput: React__default.FC<SearchInputProps>;

interface SectionHeaderProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** Sits before the title. A 14px lucide icon, usually. */
    icon?: React$1.ReactNode;
    /** What this section is. */
    title: React$1.ReactNode;
    /**
     * How many things are in it — `4`, `6 shown · 1 hidden`, `derived`.
     *
     * Kept separate from `actions` because a count is a fact about the section
     * and an action is something you do to it. They read differently and they
     * align differently.
     */
    count?: React$1.ReactNode;
    /** Trailing controls — `+ add`, `edit`, a toggle. */
    actions?: React$1.ReactNode;
    /** Renders the header without its bottom rule, for a section that opens a card. */
    bare?: boolean;
}
/**
 * The bar that titles one section of a panel.
 *
 * A panel is a stack of these: Node types, Edge types, Relationships, Selected,
 * Anchors, Recent plans. It is 35px because that is what reads as a heading
 * against 30px rows without becoming a second toolbar.
 *
 * Not a `<Card>` header — a section is a band inside a scrolling panel, not a
 * container, so it carries a rule rather than a border box.
 */
declare const SectionHeader: React$1.ForwardRefExoticComponent<SectionHeaderProps & React$1.RefAttributes<HTMLDivElement>>;

interface StageTrailStep {
    id: string;
    /** `Research`, `Dataset`. */
    label: string;
    /** Done, the one the work is at, or not reached yet. */
    state: "done" | "current" | "todo";
}
interface StageTrailProps extends Omit<React$1.HTMLAttributes<HTMLElement>, "onSelect"> {
    steps: StageTrailStep[];
    /** A step was picked — open its page. Without it the trail only shows. */
    onPick?: (id: string) => void;
}
/**
 * Where a piece of work stands in a fixed run of stages — Research, Dataset,
 * Model, Import, Explore — each a dot and its name, joined by a short rule.
 * It sits in an app header's centre, so it gives up width before anything
 * else does: under 560px of its own width only the current stage keeps its
 * name (the others keep a dot, and name themselves on hover), and the rules
 * shorten. It never pushes the header wider.
 *
 * Not {@link TimelineList}, which is events in time; this is a fixed sequence
 * and where the work is in it.
 */
declare const StageTrail: React$1.ForwardRefExoticComponent<StageTrailProps & React$1.RefAttributes<HTMLElement>>;

interface StepListStep {
    id: string;
    /** `About`, `Database`, `Team`. */
    label: string;
    /** One muted line under the label — what the step settled, or asks. */
    description?: string;
    /** Done, the one the person is on, not reached yet, or failed and waiting to be fixed. */
    state: "done" | "current" | "todo" | "failed";
}
interface StepListProps extends Omit<React$1.HTMLAttributes<HTMLElement>, "onSelect"> {
    steps: StepListStep[];
    /** A done step was picked — go back to it. Without it no step is a link. */
    onPick?: (id: string) => void;
    /**
     * `vertical` (the default) is a wizard's left column, with room for a line
     * per step. `horizontal` is the strip across the top of a short wizard in a
     * modal or page: the steps in one row joined by a rule, each label on one
     * line and no description.
     */
    orientation?: "vertical" | "horizontal";
}
/**
 * A wizard's steps, top to bottom: a marker and a name for each, joined by a
 * rule. The marker carries the state — its number while not reached, a tick
 * once done, filled while current, `!` when the step failed. Only a done step
 * links back (`onPick`): a person returns to what they settled, never jumps
 * ahead of a step that has not run.
 *
 * Not {@link StageTrail}, which is where a piece of work stands in a header's
 * centre; this is the left column of a wizard, with room for a line per step.
 */
declare const StepList: React$1.ForwardRefExoticComponent<StepListProps & React$1.RefAttributes<HTMLElement>>;

interface TabConfig {
    /** Unique identifier for the tab */
    value: string;
    /** Label text or custom React node to display in the tab */
    label: string | React__default.ReactNode;
    /**
     * Plain-text name for the tab's tooltip and its accessible name. Only needed
     * when `label` is a node rather than a string — the value is used otherwise.
     */
    name?: string;
    /** Optional icon component to show before the label */
    icon?: React__default.ElementType;
    /** Content to display when this tab is active */
    content: React__default.ReactNode;
    /** Whether this tab should be disabled */
    disabled?: boolean;
    /** Draw a close button on the tab; pressing it calls the panel's `onTabClose`. */
    closable?: boolean;
}
interface TabbedPanelProps {
    /** Array of tab configurations */
    tabs: TabConfig[];
    /** Default active tab value (uncontrolled mode) */
    defaultTab?: string;
    /** Controlled active tab value */
    activeTab?: string;
    /** Callback when tab changes */
    onTabChange?: (value: string) => void;
    /**
     * A `closable` tab's close was pressed, by its value. The tabs are yours, so
     * closing is too: drop it from `tabs`, and move `activeTab` if it was open.
     */
    onTabClose?: (value: string) => void;
    /**
     * Actions on the right of the tab bar, as `NavHorizontal` items. A panel
     * header has one action area — the right — so this is the item list itself
     * rather than full `NavHorizontal` props: the tabs already own the left.
     *
     * Give an item `menuItems` and it becomes a `…` overflow dropdown. Closing
     * is one of these items and nothing more; there is no close prop.
     *
     * ```tsx
     * headerActions={[
     *   { name: "Split editor", icon: Columns2, onClick: split },
     *   { name: "Close panel", icon: X, onClick: close },
     * ]}
     * ```
     */
    headerActions?: NavHorizontalItem[];
    /**
     * A control on the right of the tab strip, before `headerActions`, that
     * applies to **every** tab: a time window, a version. Not a place for a
     * tab's own controls — those belong in that tab's body.
     *
     * ```tsx
     * headerContent={<ToggleGroup type="single" size="sm">…</ToggleGroup>}
     * ```
     */
    headerContent?: React__default.ReactNode;
    /**
     * Fold the tabs that do not fit the header into a `…` dropdown at the end of
     * the strip, instead of letting the strip set the panel's minimum width.
     *
     * **Off by default**, so an existing panel renders exactly as it did. Turn it
     * on for a panel whose width the user controls — a resizable inspector, a
     * side panel — or any strip carrying more than a handful of tabs. The active
     * tab never folds, and arrowing onto a folded one brings it back.
     *
     * ```tsx
     * <TabbedPanel overflow tabs={nineOfThem} />
     * ```
     */
    overflow?: boolean;
    /** Accessible name for the overflow trigger. */
    overflowLabel?: string;
    /**
     * Keep every tab's content mounted and hide the inactive ones, instead of
     * mounting only the active tab.
     *
     * Off by default. Turn it on when a panel's tabs hold state worth keeping —
     * a scroll position, a half-typed edit, a live canvas — and pay for it in
     * the work every hidden tab keeps doing.
     */
    keepMounted?: boolean;
    /** Additional CSS classes for the container */
    className?: string;
    /** Additional CSS classes for the header */
    headerClassName?: string;
    /** Additional CSS classes for the body/content area */
    bodyClassName?: string;
    /** Additional CSS classes for the footer */
    footerClassName?: string;
    /** Optional footer content */
    footerContent?: React__default.ReactNode;
}
/**
 * TabbedPanel — a panel whose views sit behind one `md` tab strip.
 *
 * The strip is a `NavItems` tab list (`variant="underline"`), not a Radix
 * `Tabs`: the same component draws this kit's nav rails and its workbook tabs,
 * so tab keyboard behaviour, the `…` overflow and the three visual treatments
 * are written once. Switching content here is a plain `active === value`,
 * which is what makes `keepMounted` possible — Radix unmounts an inactive
 * `TabsContent`, and a panel that tears its canvas down on every tab switch is
 * not a panel anyone wants.
 */
declare function TabbedPanel({ tabs, defaultTab, activeTab, onTabChange, onTabClose, headerActions, headerContent, overflow, overflowLabel, keepMounted, className, headerClassName, bodyClassName, footerClassName, footerContent, }: TabbedPanelProps): React__default.JSX.Element;

/**
 * Which rows of a tree are open, by key — `true` for every one. The same shape
 * as a `DataTable`'s `expanded`, so a page holding both passes one value.
 */
type ExpandedKeys = true | Record<string, boolean>;
interface UseExpandedKeysOptions {
    /** Controlled. Pair it with `onExpandedChange`. */
    expanded?: ExpandedKeys;
    /** Uncontrolled: what is open at first. Closed by default. */
    defaultExpanded?: ExpandedKeys;
    onExpandedChange?: (expanded: ExpandedKeys) => void;
    /** Every key that can open, so closing one row of `true` keeps the rest open. */
    keys: string[];
}
/**
 * Open and close the rows of a tree, controlled or not. What a chart drawn as
 * rows uses to nest — a Gantt's subtasks, a heat strip's children — so each
 * opens the same way and reports the same value.
 */
declare function useExpandedKeys({ expanded, defaultExpanded, onExpandedChange, keys, }: UseExpandedKeysOptions): {
    isOpen: (key: string) => boolean;
    toggle: (key: string) => void;
};

/**
 * What a bar did with its slice of the clock.
 *
 * These are the engine's own step statuses (`StepStatus`, plus `skipped` for a
 * branch that never ran), not a second vocabulary: a Gantt row and a log line
 * are the same work seen twice, so they say the same word for the same state.
 * `refused` is what a rule stopped — reached for and not allowed — which is a
 * different fact from `skipped`, and both are drawn.
 */
type GanttStatus = "succeeded" | "running" | "failed" | "needs_input" | "stopped" | "skipped" | "queued" | "refused";
/** A `Date`, an ISO string, or epoch milliseconds — whatever the JSON carried. */
type GanttInstant = string | number | Date;
/**
 * One bar on the clock. A row's own bar is one of these, so is each earlier
 * attempt — the failed one sitting to the left of the one that stuck — and so
 * is each of the row's `bars`.
 */
interface GanttBar {
    /** Offset from the run's zero. Use this, or `startedAt` with `origin`. */
    startMs?: number;
    durationMs?: number;
    startedAt?: GanttInstant;
    finishedAt?: GanttInstant;
    status?: GanttStatus;
    /** Overrides the hover text, which otherwise reads `key · status · duration`. */
    title?: string;
    /**
     * Names the bar, so it can be picked on its own — `fetch_source#1`. Only a
     * bar in a row's `bars` has one; the row's own bar is picked with the row.
     */
    key?: string;
    /**
     * Written in the bar — the task a slot held, the participant a layer reached.
     * A row with a labelled bar grows to the `xs` control height to carry it, and
     * the bar draws as a card with its fill as a rail, so the text stays legible
     * on any status or palette colour.
     */
    label?: React$1.ReactNode;
    /**
     * Which entry of `palette` paints it, in place of its status fill — a layer,
     * a lane, an agent. A group the palette does not name keeps the status fill,
     * and a `failed` or `refused` bar is always drawn as one.
     */
    group?: string;
    /**
     * The class that paints it — `bg-data-aqua` — over its status fill and its
     * `group`, a failure or a refusal included. For a surface that colours its
     * bars by what they are (an LLM call, a query, a refused step) rather than
     * by how they ended: the surface then owns the colour of every bar it sets.
     */
    fill?: string;
    /**
     * `solid` (the default) is spent time. `outline` is time held but not spent
     * — queued, waiting on a gate; `dashed` is time that may be spent — declared,
     * not yet dispatched.
     */
    variant?: "solid" | "outline" | "dashed";
    /**
     * A second line under the label — `1,204 of 1,251`, `503`. A row with one
     * grows to the `md` control height to carry both lines.
     */
    note?: React$1.ReactNode;
    /** A small mark at the bar's end — a `Badge`, an icon, a count. Drawn with a label. */
    chip?: React$1.ReactNode;
    /**
     * What this bar did, for its own hover card — the same fields a row's card
     * reads. A row with a bar that has one opens no card of its own: its bars
     * do, so the reader gets the bar under the cursor rather than the row.
     */
    summary?: React$1.ReactNode;
    result?: React$1.ReactNode | Record<string, unknown>;
    error?: {
        code?: React$1.ReactNode;
        message?: React$1.ReactNode;
        detail?: React$1.ReactNode;
    };
    log?: React$1.ReactNode;
}
/**
 * One row: a task on a run's clock, a worker slot, a layer, a participant —
 * whatever the surface groups time by. It carries its own bar, earlier
 * attempts, many `bars` of its own, and the `rows` it opens into.
 */
interface GanttRow extends GanttBar {
    /** What the log lines call it — `task_key`, `slot-1`, `ingest`. Also the row's label. */
    key: string;
    /** Shown instead of `key`, when the row wants a human name. */
    label?: React$1.ReactNode;
    /** Earlier attempts, oldest first. A failed one draws in `destructive`. */
    attempts?: GanttBar[];
    /**
     * Many bars on one row, each a thing of its own rather than a retry — what a
     * worker slot held in order, what a layer was reached for. Drawn with the
     * row's own bar, if it has one; give each a `label` to say what it was.
     */
    bars?: GanttBar[];
    /** Overrides the right-hand duration cell. `—` when the row never ran. */
    duration?: React$1.ReactNode;
    /** One line — what it said. The card's last line. */
    log?: React$1.ReactNode;
    /** A sentence under the card's header, when the row wants one. */
    summary?: React$1.ReactNode;
    /**
     * What it produced — its `result.json`, or any part of it.
     *
     * An object renders as label/value pairs, with nested values as JSON; a node
     * renders as given, which is the hook for a kind-specific card (a table
     * preview, a subgraph thumb) without replacing the whole body.
     */
    result?: React$1.ReactNode | Record<string, unknown>;
    /** Why it failed. Drawn in `destructive`, above the result. */
    error?: {
        code?: React$1.ReactNode;
        message?: React$1.ReactNode;
        detail?: React$1.ReactNode;
    };
    /** Replaces this row's card body entirely. */
    detail?: React$1.ReactNode;
    /**
     * The rows this one opens into — the tasks it split into, the participants
     * of a layer — drawn under it, indented, when it is open. A row with no
     * timing of its own draws the stretch its rows cover.
     */
    rows?: GanttRow[];
}
/**
 * A bounded repetition — a loop's rounds — drawn as a bracket over the rows
 * it holds, with its label on a line of its own above them.
 */
interface GanttBracket {
    /** The first row it holds, by `key`. */
    from: string;
    /** The last row it holds, by `key`. Rows are matched in order, first hit. */
    to: string;
    /** `↻ 2 of 3 rounds — understood on round 2`. */
    label: React$1.ReactNode;
}
/**
 * A gate — a moment the run held and spent nothing — drawn as a rule across
 * the stretch of the clock it held, between the rows it lies between.
 */
interface GanttSeam extends Pick<GanttBar, "startMs" | "durationMs" | "startedAt" | "finishedAt"> {
    /** The row it follows, by `key`. */
    after: string;
    /** The label column's word — `approval`. */
    label: React$1.ReactNode;
    /** What it was and how it resolved, written on the rule — `approved by ravi`. */
    note?: React$1.ReactNode;
    /** Overrides the right-hand cell, which otherwise reads the time it held. */
    duration?: React$1.ReactNode;
}
interface GanttProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onSelect"> {
    /** One entry per row, in order — a run's tasks, its slots, its layers. */
    rows: GanttRow[];
    /** The clock's zero, when bars carry timestamps. Defaults to the earliest one. */
    origin?: GanttInstant;
    /** The clock's ceiling. Defaults to the last end, or `nowMs` if that is later. */
    spanMs?: number;
    /** Draws the *now* line. Set it while the run is in flight; omit it after. */
    nowMs?: number;
    /** Marks the last axis label `8s+` — the run has not decided its own length yet. */
    openEnded?: boolean;
    /** Intervals on the axis. Five labels by default. */
    ticks?: number;
    formatTick?: (ms: number) => string;
    formatDuration?: (ms: number) => string;
    /**
     * The key column, in px. Omit it and the column takes its longest label,
     * up to 40% of the width — the surface decides the width, never the chart.
     */
    labelWidth?: number;
    /**
     * The right-hand duration column, in px. Omit it and it takes its widest
     * cell; set it on charts stacked over one clock so their tracks end together.
     */
    durationWidth?: number;
    /** Loops, bracketed over their rounds. */
    brackets?: GanttBracket[];
    /** Gates, ruled across the time they held. */
    seams?: GanttSeam[];
    /**
     * What each bar `group` is painted with — `{ ingest: "bg-data-blue" }`. The
     * kit ships no hues: a group nobody painted keeps its status fill.
     */
    palette?: Record<string, string>;
    /**
     * The inside of a bar, for every bar in `bars` — a chip, an icon, a count. Return
     * `null` for a bar that should stay a plain fill. Wins over `label`.
     */
    renderBar?: (bar: GanttBar, row: GanttRow) => React$1.ReactNode;
    /**
     * `compact` in a drawer, `comfortable` on a board. It moves the bar's
     * height, not the type scale — one component, three surfaces (SR14).
     */
    density?: "compact" | "comfortable";
    /**
     * The card on hover. On by default; a row with nothing to say shows none.
     *
     * Supplementary by design — the same facts are in the log band and in
     * `result.json`, because a hover card is not reachable by touch.
     */
    showDetail?: boolean;
    /**
     * Replaces the default card body, for every row. Return `null` for a row that
     * should not open one.
     */
    renderDetail?: (row: GanttRow) => React$1.ReactNode;
    /** Where the card sits, how fast it opens, and how wide it is. */
    detailProps?: GanttDetailProps;
    /** The row or bar picked — what the log is currently filtered to (SR15). */
    selectedKey?: string | null;
    /** Makes the rows pickable. Picking one is what filters the log. */
    onSelectRow?: (key: string) => void;
    /**
     * Makes each keyed bar pickable on its own — the task a layer was reached
     * for, rather than the layer. A row whose bars are keyed is then
     * picked by its bars, not as a whole, so a bar is never a button inside a
     * button. `selectedKey` lights a bar with that key as it lights a row.
     */
    onSelectBar?: (barKey: string, rowKey: string) => void;
    /** Which rows with `rows` are open, by key — `true` for all. Controlled. */
    expanded?: ExpandedKeys;
    /** Which are open at first, uncontrolled. Closed by default. */
    defaultExpanded?: ExpandedKeys;
    /** A row opened or closed: every open key, as a `DataTable`'s `expanded` reads. */
    onExpandedChange?: (expanded: ExpandedKeys) => void;
}
/**
 * Where the card opens. With neither `side` nor `align` it opens beside the
 * cursor, under the row; set either and it is placed against the row instead.
 */
interface GanttDetailProps {
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    sideOffset?: number;
    /** @default 200 */
    openDelay?: number;
    /** @default 80 */
    closeDelay?: number;
    /** The card's width. A `result.json` wants more than the 256px default. */
    width?: number | string;
    className?: string;
}
interface GanttDetailCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    row: GanttRow;
    /** Elapsed so far, for a row still running — it has no `durationMs` yet. */
    elapsedMs?: number;
    formatDuration?: (ms: number) => string;
}
/**
 * What one row — or one bar — did, as a card.
 *
 * The body of the hover card, and exported so a surface can compose its own
 * around the same header — `renderDetail` returning this with a kind-specific
 * block under it is the intended way to specialise, rather than redrawing the
 * header and drifting the status vocabulary.
 *
 * Order is fixed and is the order a reader asks in: what state, how long, what
 * went wrong, what came out, what it said last.
 */
declare const GanttDetailCard: React$1.ForwardRefExoticComponent<GanttDetailCardProps & React$1.RefAttributes<HTMLDivElement>>;
/**
 * Where the time went — rows of bars on one clock.
 *
 * A row is whatever a surface groups time by. Read by **task**, it answers the
 * question a run detail is opened with: a bar placed by start and sized by
 * duration puts the slow task, the retry and the branch that never ran in one
 * glance (SR14). Read by **layer**, the same drawing answers what the run
 * reached and what it was stopped from reaching: a row per layer opens into its
 * participants, and each holds the `bars` of the tasks that reached it, painted
 * by `palette` — `refused` where a rule said no, `dashed` where it was declared
 * and never dispatched. Read by **slot**, each row is a worker and its bars are
 * what it ran, in order.
 *
 * A row opens into its `rows`, indented under it, and a parent with no timing
 * of its own draws the stretch they cover as a thin rule — so a closed plan
 * still says how long it took. The clock is milliseconds by default; a plan
 * read in order passes step numbers and a `formatTick` that names them.
 *
 * Colour never carries state alone: every row names its duration, a bar titles
 * itself with its status, a row that never ran is an *outline* rather than a
 * paler fill, and a refused bar's name is struck through.
 */
declare const Gantt: React$1.ForwardRefExoticComponent<GanttProps & React$1.RefAttributes<HTMLDivElement>>;

interface TaskNodeTag {
    /** `3 lanes`, `attempt 2`, `map_over: datasets`. */
    label: React$1.ReactNode;
    /** `warning` for a retry or a hold; plain otherwise. */
    tone?: "default" | "warning";
}
interface TaskNodeProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    /** The task's `step_key`. Mono, because it is an identifier. */
    taskKey: React$1.ReactNode;
    /** What it may spend. */
    bound: Bound;
    /** The bound's swatch class, given directly — `bg-data-violet`. */
    boundSwatch?: string;
    /** The bounds' palette, when a caller would rather state the map once. */
    boundPalette?: BoundPalette;
    /**
     * How it went, when this node is painting a **run**. Omit when the node is
     * painting a plan or a draft, which have no status of their own.
     */
    status?: StatusDotProps["tone"];
    /** Chips on the bound line — lanes, attempts, a `map_over`. */
    tags?: TaskNodeTag[];
    /**
     * The one line under the chips: what it did (`1,204 of 1,251 · 1.2s`), what
     * it will do (`when: counts differ`), or how it usually behaves
     * (`p50 3.4s · 14/14`). One rendering, three readings.
     */
    meta?: React$1.ReactNode;
    /**
     * The drawing is a **record**, not a draft: a picked node gets the ring and
     * **no handles**.
     *
     * Handles are an offer to move something. A run paints status onto the plan
     * it ran and nothing on it is editable, so a handle there is a control that
     * does nothing — the one thing worse on a trace than a missing affordance.
     */
    readOnly?: boolean;
    /** Picked — draws the ring and four corner handles. */
    selected?: boolean;
    /** Needs an approval before it writes. Rings it in `warning`. */
    gate?: boolean;
    /** Did not run on this pass — present in the plan, absent from the trace. */
    dim?: boolean;
    /** A placeholder slot on a draft canvas: dashed, no fill, no content of its own. */
    ghost?: boolean;
}
/**
 * One task in a flow, as a card.
 *
 * The same card serves three renderings, which is the point: a **run** paints
 * status onto it, a **plan** paints medians, a **draft** paints handles. One
 * component, so the three views cannot drift into three different pictures of
 * the same graph.
 *
 * It is presentational and knows nothing about a canvas — no position, no
 * camera, no store. Whatever lays a flow out places these; that is why the card
 * lives here rather than in `@invana/canvas-ui`, and why `selected` is a prop
 * rather than something read from a selection.
 */
declare const TaskNode: React$1.ForwardRefExoticComponent<TaskNodeProps & React$1.RefAttributes<HTMLDivElement>>;

interface TemplateOption {
    /** The projection template — `table-compact@3`. */
    id: string;
    kind: EmissionKind;
    /**
     * Why it cannot be used on these records — `needs a time column`,
     * `needs 1 record, has 4`.
     *
     * Present means unavailable. Saying *why* is the point: a greyed row with no
     * reason reads as a bug.
     */
    unavailable?: React$1.ReactNode;
    /** A note on an available row — `in use`, `sandboxed`. */
    note?: React$1.ReactNode;
}
interface TemplatePickerProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onSelect"> {
    /** How many records are being re-rendered — `Render these 4 records as`. */
    heading?: React$1.ReactNode;
    options: TemplateOption[];
    value?: string;
    onSelect?: (id: string) => void;
    /** The reassurance under the list. */
    footnote?: React$1.ReactNode;
}
/**
 * Render the same records a different way.
 *
 * It hangs off an emission's header, because a template belongs to **that
 * emission** — not to the thread, and not to a setting somewhere else.
 *
 * Switching re-renders from records already in hand: **the query does not run
 * again**. That is why unavailable options are listed rather than hidden — the
 * reason a template does not fit ("needs a time column") is information about
 * the data, and hiding it would leave the reader wondering what else exists.
 *
 * @deprecated Import from `@invana/assistant`. This export leaves `@invana/ui` in the next release.
 */
declare const TemplatePicker: React$1.ForwardRefExoticComponent<TemplatePickerProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * How the list arranges one entry.
 *
 * `columns` — `when` is a fixed left column, entries divided by a rule. The
 * dense-log shape: `when` is short and uniform (`Fri 08:00`) and a reader
 * scanning for "what changed on Friday" reads down one edge. Needs the width.
 *
 * `rail` — `when` sits above the title and a line threads the markers. For a
 * narrow card or sidebar, where a 72px column would eat a third of the width
 * and titles wrap anyway; the rail supplies the alignment the column was.
 *
 * `compact` — `when`, the marker and the text on one line, no rules. For a few
 * dated events inside an answer, `wk 8 · Yantian port congestion notice`,
 * where rules between two lines would outweigh the lines.
 */
type TimelineVariant = "columns" | "rail" | "compact";
interface TimelineEntryProps extends Omit<React$1.HTMLAttributes<HTMLLIElement>, "title"> {
    /** When — `Fri 5 Sep`, `09:47`, `Sun`. */
    when: React$1.ReactNode;
    /** A one-line summary. The body below carries the detail. */
    title?: React$1.ReactNode;
    /** A marker in the rail — a `StatusDot`, usually. */
    marker?: React$1.ReactNode;
    /**
     * Calls the entry out on a tinted ground — the anomaly the events around it
     * explain. `compact` only.
     */
    highlight?: "error" | "warning" | "success" | "info";
    /**
     * The events this one breaks into — `TimelineEntry`s drawn under it, in the
     * list's variant, when it is open. A chevron beside the entry opens it.
     */
    nested?: React$1.ReactNode;
    /** Controlled. Pair it with `onOpenChange`. */
    open?: boolean;
    /** Uncontrolled: open at first. Closed by default. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    children?: React$1.ReactNode;
}
interface TimelineListProps extends React$1.HTMLAttributes<HTMLOListElement> {
    /** @default "columns" */
    variant?: TimelineVariant;
    children?: React$1.ReactNode;
}
interface TimelineFooterProps extends React$1.HTMLAttributes<HTMLLIElement> {
    children?: React$1.ReactNode;
}
/**
 * What happened, newest first.
 *
 * A task's history, a session's past rounds, a schedule's firings. An `<ol>`
 * because the order carries meaning — these are events in sequence, not a set.
 *
 * Both variants take the same entries; only the arrangement differs. See
 * `TimelineVariant` for which one a surface wants. An entry that breaks into
 * smaller events carries them as `nested` entries, drawn under it, in the
 * same variant, once it is opened.
 */
declare const TimelineList: React$1.ForwardRefExoticComponent<TimelineListProps & React$1.RefAttributes<HTMLOListElement>>;
declare const TimelineEntry: React$1.ForwardRefExoticComponent<TimelineEntryProps & React$1.RefAttributes<HTMLLIElement>>;
/**
 * What to do next, at the end of the rail — `View changelog →`, `See all runs`.
 *
 * The rail runs into it, which is what says the list continues rather than
 * stops. `role="presentation"` because a footer is not one of the events: it
 * drops the `<li>` from the list's count while its content stays readable.
 *
 * `columns` has no rail to run on, so the footer is a plain last row there.
 */
declare const TimelineFooter: React$1.ForwardRefExoticComponent<TimelineFooterProps & React$1.RefAttributes<HTMLLIElement>>;
interface TimelineSectionProps extends React$1.HTMLAttributes<HTMLLIElement> {
    children?: React$1.ReactNode;
}
/**
 * A label over a run of entries — `Before`, `Spike`, `After` — for events read
 * around one moment rather than as one sequence.
 */
declare const TimelineSection: React$1.ForwardRefExoticComponent<TimelineSectionProps & React$1.RefAttributes<HTMLLIElement>>;

/** How a call ended. `proposed` is a call that laid out a change and wrote nothing. */
type ToolCallStatus = "succeeded" | "running" | "failed" | "refused" | "proposed";
/** One fact about the call: its label, its value, and a link or button after it. */
interface ToolCallFact {
    label: React$1.ReactNode;
    value: React$1.ReactNode;
    /** A link after the value — `Open connection`, `Show in trace`. */
    action?: React$1.ReactNode;
}
/** A titled run of facts — `In the conversation`, `The call`. */
interface ToolCallGroup {
    title: React$1.ReactNode;
    facts: ToolCallFact[];
}
/** One thing the call carried: what went in, what came back, what the LLM saw. */
interface ToolCallRecord {
    title: React$1.ReactNode;
    /** The text as recorded. */
    body: React$1.ReactNode;
    /** Set in the mono face on a muted ground, as code is; plain text otherwise. */
    code?: boolean;
    /** A note under it, with `action` after: `412 of 5,980 characters kept` · `Show all`. */
    note?: React$1.ReactNode;
    action?: React$1.ReactNode;
    /** The control that copies it. */
    copy?: React$1.ReactNode;
}
interface ToolCallCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    /** The tool's name, as the engine records it. */
    tool: string;
    status: ToolCallStatus;
    /** Replaces the status word — `Refused by the World`. */
    statusLabel?: React$1.ReactNode;
    /** One line under the name: where, when, which request. */
    subtitle?: React$1.ReactNode;
    /** What happened, in a sentence or two, over the rest. */
    what?: {
        title: React$1.ReactNode;
        text?: React$1.ReactNode;
        note?: React$1.ReactNode;
    };
    groups?: ToolCallGroup[];
    records?: ToolCallRecord[];
    /** At the right of the header: previous and next call, close. */
    actions?: React$1.ReactNode;
    /** Under the body: what the card does with this call, as buttons. */
    footer?: React$1.ReactNode;
    /** A line after the records — `Secrets are masked before they are stored`. */
    notice?: React$1.ReactNode;
}
/**
 * One tool call, read in full: what it was, what happened, where it sits, what
 * went in and what came back.
 *
 * The card behind a trace's bar and a call-log row alike. It draws what it is
 * given and decides nothing: the status word, the facts and every record's text
 * come from the engine, so the same call reads the same wherever it is opened.
 *
 * It fills the height it is placed in, with the body scrolling between a fixed
 * header and footer, so a sheet needs nothing more than a width.
 */
declare const ToolCallCard: React$1.ForwardRefExoticComponent<ToolCallCardProps & React$1.RefAttributes<HTMLDivElement>>;

/** One control of a toolbar: a word, or an icon named by its tooltip. */
interface ToolbarAction {
    id: string;
    /** The word, or — with an `icon` — the tooltip and accessible name. */
    label: string;
    /** Draws the control as an icon; the caller's, at 16px. */
    icon?: React$1.ReactNode;
    /** A toggle that is on — `Lock` while the canvas is locked. */
    pressed?: boolean;
    disabled?: boolean;
}
/** A rule between groups of controls. */
interface ToolbarSeparator {
    separator: true;
}
type ToolbarItem = ToolbarAction | ToolbarSeparator;
interface ToolbarProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    items: ToolbarItem[];
    /** A control was pressed, by its `id`. */
    onAction?: (id: string) => void;
}
/**
 * A row of controls over a canvas or a panel — icon toggles named by their
 * tooltips, words, and rules between groups — on the control scale a step
 * below its bar (`sm`). What each control does is the caller's: it says which
 * was pressed.
 */
declare const Toolbar: React$1.ForwardRefExoticComponent<ToolbarProps & React$1.RefAttributes<HTMLDivElement>>;

interface TouchItem {
    layer: Layer;
    /** What it amounts to — `3 calls`, `1,284 rows`, `miss`, `asked + approved`. */
    note?: React$1.ReactNode;
    /** What to call it, when {@link layerLabel} is not what this surface says. */
    label?: React$1.ReactNode;
    /** A guardrail said no. Struck in place, never dropped. */
    refused?: boolean;
    /** Allowed, and nothing reached for it. Present, and visibly not in play. */
    dim?: boolean;
}
interface TouchStripProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "children"> {
    items: TouchItem[];
    palette?: LayerPalette;
    /**
     * `row` (default) is one cell per layer on one line, above a trace. `column`
     * is one line per layer, the note right-aligned — how a 420px panel reads the
     * same summary, where six cells on a line would truncate every note.
     */
    orientation?: "row" | "column";
}
/**
 * What a run touched at all — one cell per layer, on one line.
 *
 * This is a **summary**, and the whole reason it is a strip and not an axis.
 * *What did this touch* is answered once for the whole run, so it costs one
 * line above the list; drawn as a band per layer down a trace it would be a
 * matrix one sixth full, because a step spends exactly one layer.
 *
 * **Refused is struck in place and never touched is dimmed, and neither is
 * hidden.** The gap between what a world allowed and what the run reached for
 * is the finding: three layers allowed and never touched is an invitation to
 * narrow, and a refusal is an invitation to widen or to accept that the graph
 * cannot answer. A strip that showed only what was spent could say neither.
 */
declare const TouchStrip: React$1.ForwardRefExoticComponent<TouchStripProps & React$1.RefAttributes<HTMLDivElement>>;

/**
 * The one base every stepped walk is built on — a `Tour` of the interface, a `Presenter` of a
 * script (a board's story, a canvas playbook). It knows no step's content: only how many there
 * are, where the walk is, and how to move.
 *
 * - **Held or hosted.** Omit `index` and the stepper holds the position; pass it and the host
 *   does (a canvas playbook whose position lives in the engine), and `onMove` is asked to move.
 * - **One move at a time.** `onMove` may return a promise — playing a canvas step lays it out
 *   and glides the camera — and the stepper is `busy` until it settles. A move asked for while
 *   busy (a held key, a double click) is dropped, never queued. A move that throws is `error`.
 * - **Before the first.** `before` adds position `-1`: nothing played yet, as a playbook starts.
 * - **Play.** With `playEvery`, `play` steps on by itself at that pace and stops at the last
 *   step; any key or click anywhere stops it, so a reader always has the walk back.
 */
interface UseStepperOptions {
    /** How many steps there are. */
    count: number;
    /** The position, when the host holds it; omit to let the stepper hold it. */
    index?: number;
    /** Where a stepper that holds the position starts. Default the lowest position. */
    initial?: number;
    /** A position before the first step exists, `-1`. Default `false`. */
    before?: boolean;
    /** Wrap around at the ends instead of stopping. Default `false`. */
    loop?: boolean;
    /** Asked to move to `to`; may return a promise, and the stepper is busy until it settles. */
    onMove?: (to: number) => void | Promise<void>;
    /** `next` on the last step, not looping. */
    onComplete?: () => void;
    /** Play's pace in ms. Omit it and the walk cannot play. */
    playEvery?: number;
}
/** A stepper's state and its moves, from {@link useStepper}. */
interface Stepper {
    /** The position: `0`-based, `-1` before the first step. */
    index: number;
    count: number;
    /** At the lowest position (`0`, or `-1` with `before`). */
    isFirst: boolean;
    /** At the last step. */
    isLast: boolean;
    canNext: boolean;
    canPrevious: boolean;
    /** A move is in flight. */
    busy: boolean;
    /** Why the last move failed, until the next one. */
    error: string | null;
    /** The walk can play (`playEvery` given, and there are steps). */
    canPlay: boolean;
    playing: boolean;
    next: () => Promise<void>;
    previous: () => Promise<void>;
    goTo: (index: number) => Promise<void>;
    /** Step on by itself; from the last step, start over. */
    play: () => void;
    pause: () => void;
    /** ← → and PageUp / PageDown step, for the element the reader focuses. */
    onKeyDown: (event: React$1.KeyboardEvent) => void;
}
/** A stepper over `count` steps. Headless: `StepperControls`, `StepperDots`, `Tour` and `Presenter` draw it. */
declare function useStepper(options: UseStepperOptions): Stepper;
interface StepperControlsProps {
    stepper: Stepper;
    /** Show Play / Pause. Default: when the stepper can play. */
    showPlay?: boolean;
    /** Leave the walk. Omit it and there is no ✕. */
    onClose?: () => void;
    previousLabel?: string;
    nextLabel?: string;
    closeLabel?: string;
    className?: string;
}
/**
 * ◀ · `n/N` · ▶ (· Play) (· ✕) — a stepper's moves at toolbar size. Every button carries a
 * name, and ← → step while focus is inside it.
 */
declare function StepperControls({ stepper, showPlay, onClose, previousLabel, nextLabel, closeLabel, className, }: StepperControlsProps): React$1.JSX.Element;
/** Play or Pause; its own click and Enter / Space never reach the stepper's "any key or click stops it". */
declare function PlayButton({ stepper, className }: {
    stepper: Stepper;
    className?: string;
}): React$1.JSX.Element;
interface StepperDotsProps {
    stepper: Stepper;
    /** Each step's name, for its dot's tooltip and accessible name. */
    labels?: string[];
    className?: string;
}
/** One dot per step — done, current, to come; a click moves there, and ← → step while focus is on one. */
declare function StepperDots({ stepper, labels, className }: StepperDotsProps): React$1.JSX.Element;

/** One step a presenter shows: its title, and what is said over it. */
interface PresenterStep {
    id: string;
    title: React$1.ReactNode;
    /** What is said over the step — a story's caption, a playbook's narration. */
    narration?: React$1.ReactNode;
}
interface PresenterProps {
    /** The walk: from `useStepper`, or a host's stepper over its own engine. */
    stepper: Stepper;
    steps: PresenterStep[];
    /**
     * `deck` (default): the step's title and narration at reading size, `Step n / N`, ◀ Previous ·
     * the dots · Next ▶, Play, ✕. `compact`: the title as the prompt it answers, the narration
     * beside an icon, the dots — the moves are a `StepperControls` elsewhere (a toolbar).
     */
    variant?: "deck" | "compact";
    /** One dot per step. Default `true`. */
    showDots?: boolean;
    /** Deck: Play / Pause. Default: when the stepper can play. */
    showPlay?: boolean;
    /** Deck: leave presenting. Omit it and there is no ✕. */
    onClose?: () => void;
    /** Compact: what leads the title. */
    renderTitleIcon?: (step: PresenterStep) => React$1.ReactNode;
    /** Compact: the icon beside the narration. */
    narrationIcon?: React$1.ReactNode;
    /** The presenter's accessible name. */
    label?: string;
    emptyLabel?: string;
    /** Shown before the first step, when the stepper has a position before it. */
    startLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    closeLabel?: string;
    className?: string;
}
/**
 * A script presented step by step — a board's story, a canvas playbook: the step's title and
 * narration, where the walk is, and the moves. It draws a `Stepper` and knows nothing of what a
 * step changes; the host does that in the stepper's `onMove`. ← → step while focus is inside it.
 */
declare function Presenter({ stepper, steps, variant, showDots, showPlay, onClose, renderTitleIcon, narrationIcon, label, emptyLabel, startLabel, previousLabel, nextLabel, closeLabel, className, }: PresenterProps): React$1.JSX.Element;

/**
 * A single clickable/displayed reference shown in a step's
 * "REFERENCED COMPONENTS" row.
 */
interface TourReference {
    label: string;
    /** Optional leading icon (e.g. a Lucide component). */
    icon?: React$1.ElementType;
    /** When set, the chip becomes a button. */
    onClick?: () => void;
}
/**
 * A single step of a {@link Tour}. Provide the typed fields for the standard
 * layout, or use {@link TourStep.content} as an escape hatch to render a fully
 * custom body.
 */
interface TourStep {
    id?: string;
    title: React$1.ReactNode;
    body?: React$1.ReactNode;
    /** Highlighted callout box, e.g. label "LANGUAGE LESSON". */
    callout?: {
        label?: string;
        content: React$1.ReactNode;
    };
    /** Chip row, e.g. label "REFERENCED COMPONENTS". */
    references?: {
        label?: string;
        items: TourReference[];
    };
    /** Replaces the typed body/callout/references region when provided. */
    content?: React$1.ReactNode;
}
/** Step state + navigation handlers, produced by {@link useTour}. */
interface TourController {
    step: TourStep | undefined;
    /** 0-based index of the active step. */
    current: number;
    total: number;
    isFirst: boolean;
    isLast: boolean;
    next: () => void;
    prev: () => void;
    goTo: (index: number) => void;
    exit: () => void;
    /** ← → and PageUp / PageDown step while focus is inside the tour. */
    onKeyDown?: (event: React$1.KeyboardEvent) => void;
}
interface UseTourOptions {
    steps: TourStep[];
    /** Initial 0-based step index. Default `0`. */
    initialStep?: number;
    /** Wrap around at the ends instead of stopping. Default `false`. */
    loop?: boolean;
    onStepChange?: (index: number) => void;
    /** Called when `next` is pressed on the last step (and not looping). */
    onComplete?: () => void;
    /** Called when `exit` is invoked. */
    onExit?: () => void;
}
/**
 * Headless controller for a {@link Tour}: a `useStepper` over its steps, holding the position.
 * Pass the result to `<Tour controller={...} />`, or let `<Tour steps={...} />` manage its own
 * controller internally.
 */
declare function useTour(options: UseTourOptions): TourController;
type TourPosition = "static" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
interface TourProps {
    /** External controller from {@link useTour}. Omit to self-manage from `steps`. */
    controller?: TourController;
    /** Steps used to build an internal controller when `controller` is omitted. */
    steps?: TourStep[];
    onExit?: () => void;
    onComplete?: () => void;
    badgeLabel?: string;
    prevLabel?: string;
    nextLabel?: string;
    /** Label for the Next button on the last step. */
    finishLabel?: string;
    exitLabel?: string;
    showExit?: boolean;
    /** Show the "{current} / {total}" counter. Default `true`. */
    showCounter?: boolean;
    /** Show a slim progress bar under the header. Default `false`. */
    showProgressBar?: boolean;
    position?: TourPosition;
    className?: string;
}
/**
 * A self-contained, step-through tour panel: header with a label badge, step
 * counter and exit action; a body with title, copy, an accented callout and a
 * row of reference chips; and Prev / Next footer controls.
 *
 * @example
 * ```tsx
 * <Tour steps={steps} onExit={close} onComplete={close} />
 * ```
 * @example
 * ```tsx
 * const tour = useTour({ steps, onExit: close });
 * <Tour controller={tour} position="bottom-right" />
 * ```
 */
declare function Tour({ controller, steps, onExit, onComplete, badgeLabel, prevLabel, nextLabel, finishLabel, exitLabel, showExit, showCounter, showProgressBar, position, className, }: TourProps): React$1.JSX.Element | null;

interface TraceListProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /**
     * `default` is the run view: stripe, sequence, layer, duration. `progress` is
     * the trace a running answer streams — a dot per step (filled when done,
     * pulsing while it runs, hollow while it waits), the step in plain text, and
     * its timing or count at the right in mono.
     */
    variant?: "default" | "progress";
    children?: React$1.ReactNode;
}
/**
 * A run, in the order it happened.
 *
 * The default reading of a trace, because *what happened, and then what* is the
 * cheapest honest answer to a reader opening a run. Its rows are
 * {@link TraceStep}s; a bounded repetition **contains** its rounds
 * ({@link TraceLoop}) and a gate lies **between** rows ({@link TraceGate}).
 *
 * Nothing here is an axis. The layer a step spent is a column on its row, so a
 * list nests for free and a second round is simply another row inside the box
 * that holds it. The clock reading of the same trace is `Gantt`, by task or by layer.
 */
declare const TraceList: React$1.ForwardRefExoticComponent<TraceListProps & React$1.RefAttributes<HTMLDivElement>>;
interface TraceStepProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onSelect" | "role"> {
    /** Where it sits in the run — the sequence number. */
    seq?: React$1.ReactNode;
    /** The step's key — `execute_query`. Mono, because it is the plan's own word. */
    name: React$1.ReactNode;
    /** One line: what it did, in the graph's terms. */
    description?: React$1.ReactNode;
    /** The participant class it spent. A step spends exactly one. */
    layer?: Layer;
    /** What it spent it on — `extract`, `decide`, `read_only`, `schema`. */
    role?: React$1.ReactNode;
    /** How long it took, or `—` when it never ran. */
    duration?: React$1.ReactNode;
    /** Under the duration — `ok`, `round 2`, `1,284 rows`, `skipped`. */
    note?: React$1.ReactNode;
    /** The exception this row carries — a `MarkChip`. */
    mark?: React$1.ReactNode;
    palette?: LayerPalette;
    /** A delegated run's steps sit under the step that spawned them. */
    depth?: number;
    /** Dispatched to nobody: queued, held, or never reached. Present, not in play. */
    dim?: boolean;
    /** It ran and it failed, or it was refused. The name is struck, in the destructive tone. */
    struck?: boolean;
    selected?: boolean;
    onSelect?: () => void;
    /**
     * Where the step is, in a `progress` list: `done`, `running`, `pending`,
     * `failed`, `waiting` on the reader, `retrying` after a failed attempt, or
     * `stopped` by the reader. Defaults to `done`. The run view says the same
     * with `dim` and `struck`.
     */
    status?: "done" | "running" | "pending" | "failed" | "waiting" | "retrying" | "stopped";
    /** Why a failed step failed, on a line under it in a `progress` list. */
    error?: React$1.ReactNode;
}
/**
 * One event of a run: a step, and everything that is true of it.
 *
 * **The stripe is the layer.** A step touches exactly one participant class, so
 * the layer is a 3px rail down the row rather than a column of its own — which
 * leaves the row's width for the two things a reader is actually scanning, the
 * step's key and what it did.
 *
 * A row keeps its place in every state. A step that is painting right now, one
 * that was skipped because the step above it failed, one that was refused: all
 * three stay where they sit in the order, dimmed or struck. A list that dropped
 * them would be a list that cannot say *nothing below the failure was
 * dispatched*.
 */
declare const TraceStep: React$1.ForwardRefExoticComponent<TraceStepProps & React$1.RefAttributes<HTMLDivElement>>;
interface TraceLoopProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** What bounded it — `↻ 2 of 3 rounds — understood on round 2`. */
    label: React$1.ReactNode;
    /** Hard right — `3 events · 42.8s`. */
    summary?: React$1.ReactNode;
    /** The rail and wash it is drawn in. Defaults to the warning token. */
    tone?: "warning" | "info" | "muted";
    children?: React$1.ReactNode;
}
/**
 * A bounded repetition, drawn by containment.
 *
 * The rounds are **inside** it, so a second round is one more row in the box
 * and a list nests for free. Drawing a loop as a marker beside its rows would
 * make a reader reconstruct which rows it held; drawing it as a bracket down the
 * side is the clock reading's job, where the axis is time and rows are bands.
 */
declare const TraceLoop: React$1.ForwardRefExoticComponent<TraceLoopProps & React$1.RefAttributes<HTMLDivElement>>;
interface TraceGateProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** What it is — `approval — approved by ravi`. */
    label: React$1.ReactNode;
    /** What it cost — `waited 2m 04s · nothing was spent while it waited`. */
    note?: React$1.ReactNode;
    /** Defaults to the destructive token, which is what a stop is drawn in. */
    tone?: "destructive" | "warning" | "muted";
    /**
     * Which side of the line the cost falls on. `before` — nothing has been spent
     * yet; `after` — the work up to here is already paid for.
     */
    edge?: "before" | "after";
}
/**
 * A gate — a rule across the list, never a row in it.
 *
 * It is dispatched by nobody, holds no slot and spends no participant, so it is
 * not a step: it is a **condition on the way into one**. Drawn as a full-width
 * rule with its chip hung off the side the cost falls on, *above this, nothing
 * has been spent* becomes something the drawing says rather than something a
 * legend has to claim.
 */
declare const TraceGate: React$1.ForwardRefExoticComponent<TraceGateProps & React$1.RefAttributes<HTMLDivElement>>;

interface TreeViewProps {
    style?: React$1.CSSProperties;
    className?: string;
    items: TreeItem[];
    header?: React$1.ReactElement;
    searchable?: boolean;
    /** The search box's placeholder and accessible name — "Filter models and types". */
    searchPlaceholder?: string;
    /**
     * Drawn on the filter's row, at its right: the view's own actions, such as
     * an icon button "New model" (+) and a ⋯ menu. Each needs an accessible name.
     */
    searchActions?: React$1.ReactNode;
    /**
     * `card` (the default) is a bordered box with guide lines. `column` fills a
     * left-side column: full height, flat, the filter on top, rows indented
     * 14px a level with no guides.
     */
    variant?: "card" | "column";
    /**
     * The open item's id: its row is lit and carries `aria-current`. A list lights
     * every row in it, as filters picked in two groups do, and marks none current.
     */
    activeId?: string | number | ReadonlyArray<string | number>;
    /**
     * Which items are open, by id — `true` for every one; the same shape as a
     * `DataTable`'s or a `Gantt`'s `expanded`. Passing it makes expansion
     * controlled; pair it with `onExpandedChange`.
     */
    expanded?: ExpandedKeys;
    /**
     * Uncontrolled: what is open at first. Omit both this and `expanded` and
     * each item keeps its own state, starting at its `isExpanded`.
     */
    defaultExpanded?: ExpandedKeys;
    /** Fires with what is open whenever a row folds or opens. */
    onExpandedChange?: (expanded: ExpandedKeys) => void;
    /** A short fact right-aligned on a group's header, by group name — "4 models". */
    groupMeta?: Record<string, React$1.ReactNode>;
}
/**
 * A nested list with an optional filter. `card` is a bordered box with guide
 * lines; `column` fills a left-side column, as the shell's tree column does.
 * Rows can be lit (`activeId`), opened from outside (`expanded`), and carry
 * a right-aligned meta in a tone, a status dot, a tooltip and a link.
 */
declare const TreeView: React$1.FC<TreeViewProps>;
interface TreeItem {
    id: string | number;
    label: string;
    icon?: React$1.ReactElement<React$1.ComponentProps<'svg'>> | React$1.ReactNode;
    /** Called with the row's id and label, and the click event (to `preventDefault` a link for a router). */
    onClick?: (id: string | number, label: string, event: React$1.MouseEvent) => void;
    /** Where this item starts when the tree takes neither `expanded` nor `defaultExpanded`: open (the default) or shut. */
    isExpanded?: boolean;
    children?: TreeItem[];
    /** A count or short fact, right-aligned. */
    meta?: React$1.ReactNode;
    /** The meta's colour: `warning` for "staged", `destructive` for "end gone". Muted by default. */
    metaTone?: TextTone;
    /** A status dot before the meta. */
    tone?: StatusDotProps["tone"];
    /** On a top-level item: drawn under this header with the others that share it, in first-seen order. */
    group?: string;
    /** The row's tooltip. */
    title?: string;
    /** Draws the row as a link to this address. */
    href?: string;
    /**
     * The row's label is semibold, with or without children: a model in a tree of models
     * (boards `tree.global`, `tree.health`). Rows with children are medium weight without it.
     */
    strong?: boolean;
}
declare const TreeItem: React$1.FC<{
    item: TreeItem;
    depth?: number;
}>;

declare const underDevelopmentVariants: (props?: ({
    size?: "sm" | "lg" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface UnderDevelopmentProps extends VariantProps<typeof underDevelopmentVariants> {
    title?: string;
    description?: string;
    iconSize?: number;
    className?: string;
}
declare function UnderDevelopment({ title, description, iconSize, size, className, }: UnderDevelopmentProps): React$1.JSX.Element;

/** One page in the strip — its tab label plus the content shown when active. */
interface WorkbookPage {
    /** Stable identity — the key for mounting and the value passed to callbacks. */
    id: string;
    /** Tab label. */
    title: string;
    /** What renders in the body when this page is active (or, with
     *  `keepMounted`, stays mounted-but-hidden while another page is active). */
    content: ReactNode;
    /** Optional leading icon in the tab. */
    icon?: ElementType;
    /** Disable selecting this tab. */
    disabled?: boolean;
    /** Extra classes for *this* tab button (win over the built-ins via
     *  tailwind-merge) — e.g. a per-page accent. */
    tabClassName?: string;
    /** Inline styles for *this* tab button — e.g. a custom brand colour. */
    tabStyle?: CSSProperties;
    /** Draw an inline `×` on this tab (active or not) that calls the view's
     *  `onClose`, in place of the caret menu — for a page with nothing to manage
     *  but its own closing. Needs `onClose`. */
    closable?: boolean;
}
/**
 * One entry in the active tab's actions dropdown. The consumer supplies the list
 * (`pageMenuItems`); each item's `onSelect` is invoked with the id of the page
 * whose menu is open. This is how a host declares what a page can do — rename,
 * duplicate, remove, export, … — without the view knowing any of those verbs.
 */
interface WorkbookPageMenuItem {
    /** Stable key for the row. */
    id: string;
    /** Row label. */
    label: string;
    /** Optional leading icon. */
    icon?: ElementType;
    /** Invoked with the active page's id when the row is chosen. */
    onSelect: (pageId: string) => void;
    /** Render with destructive (danger) styling — e.g. "Remove". */
    destructive?: boolean;
    /** Disable the row — a boolean, or a predicate on the page id (e.g. disable
     *  "Remove" on the last remaining page). */
    disabled?: boolean | ((pageId: string) => boolean);
    /** Draw a separator immediately *before* this row (to group actions). */
    separatorBefore?: boolean;
}
/**
 * An extra icon button for the header's right-pinned control cluster (next to the
 * pager / `+`) — e.g. settings, about, help. Strip-level, not per-page: its
 * `onSelect` takes no page id. The consumer supplies the list via `headerActions`.
 */
interface WorkbookAction {
    /** Stable key for the button. */
    id: string;
    /** Accessible label / tooltip. */
    label: string;
    /** Icon component. */
    icon: ElementType;
    /** Click handler. */
    onClick: () => void;
    /** Optional disabled state. */
    disabled?: boolean;
}
interface WorkbookProps {
    /** The pages, in tab order. */
    pages: WorkbookPage[];
    /** Id of the active page. */
    activeId: string;
    /** Select a page (tab click). */
    onSelect: (id: string) => void;
    /** Show a `+` (in the pager cluster) that requests a new page. Omit to hide it. */
    onAdd?: () => void;
    /** Which edge of the body the tab strip sits on — `'top'` (default) or
     *  `'bottom'`, the spreadsheet look, with each tab open at its top. */
    tabPosition?: 'top' | 'bottom';
    /** Which end of the strip the pager cluster (prev / next / `+`) docks at —
     *  `'start'` (left of the tabs) or `'end'` (right of the tabs). Default `'end'`. */
    pagerPosition?: 'start' | 'end';
    /** Extra icon buttons pinned to the far right of the strip (right of the pager)
     *  — e.g. settings, about. Optional. */
    headerActions?: WorkbookAction[];
    /** Actions offered on the **active** tab via a caret dropdown. Omit (or pass an
     *  empty list) to hide the caret entirely. */
    pageMenuItems?: WorkbookPageMenuItem[];
    /** Close a page — invoked by the `×` on a `closable` page. */
    onClose?: (id: string) => void;
    /** Tooltip / aria label for the add button. */
    addLabel?: string;
    /** Fold tabs that don't fit into a `…` menu at the end of the strip, instead of
     *  scrolling the strip horizontally. Default `true` — the pager still steps
     *  through every page, folded or not. */
    overflow?: boolean;
    /** Accessible label / tooltip for the overflow (`…`) trigger. */
    overflowLabel?: string;
    /** Keep every page mounted and hide the inactive ones (default `true`), so a
     *  page's state survives tab switches — a canvas's camera and layout, a
     *  board's scroll and fetched data. Set `false` to mount only the active page. */
    keepMounted?: boolean;
    /** What the body shows while `activeId` names no page: the host's own empty state. */
    empty?: ReactNode;
    /** Extra classes on the root column. */
    className?: string;
    /** Extra classes on the header (tab strip). */
    headerClassName?: string;
    /** Extra classes on the body. */
    bodyClassName?: string;
    /** Extra classes applied to *every* tab button (win over the built-ins via
     *  tailwind-merge). Per-page `WorkbookPage.tabClassName` layers on top of this. */
    tabClassName?: string;
    /** Extra classes applied to the **active** tab only — override the default
     *  folder-tab look (e.g. a different accent colour). */
    activeTabClassName?: string;
}
/**
 * A folder-tab strip over independent pages. The active tab carries a
 * caret dropdown of consumer-supplied {@link WorkbookPageMenuItem}s (rename /
 * duplicate / remove / …). Presentational and engine-agnostic — the consumer owns
 * the page list + active id and applies the reported intents. See the module
 * header for `keepMounted` and strip-renderer notes.
 */
declare function Workbook({ pages, activeId, onSelect, onAdd, tabPosition, pagerPosition, headerActions, pageMenuItems, onClose, addLabel, overflow, overflowLabel, keepMounted, empty, className, headerClassName, bodyClassName, tabClassName, activeTabClassName, }: WorkbookProps): React$1.JSX.Element;

/**
 * The base of the kit's definition cards and their chips — {@link WorldDefinition}
 * and {@link PolicyDefinition}, {@link WorldChip} and {@link PolicyChip}.
 *
 * Two jobs that share mechanics share a base, not a component: a World says what a
 * read is about, a policy what may leave, and the two sit side by side in front of
 * one reader. So they are drawn alike — the same header, bands, rows and link —
 * and say different things. Internal to the kit: not exported from the package.
 */
/** The link at a card's foot. A click dispatches `onAction(id)`. */
interface DefinitionAction {
    id: string;
    /** `Open this World in Model`, `Open in Access`, `Attach a cap in Access`. */
    label: string;
}
/**
 * One condition, or a group of them. A group is drawn as `all of` / `any of`
 * over its children, each a step further in.
 */
type ConditionTree = {
    text: string;
} | {
    op: "all" | "any";
    children: ConditionTree[];
};
/** The conditions on one node or edge type. */
interface TypeConditions {
    type: string;
    /** None: the type is listed with its note alone (`airport · all records`). */
    condition?: ConditionTree;
    /** Muted after the type: what the engine counted (`1,902 of 1,940`). */
    note?: string;
}

/** A row's value and a muted note after it. */
interface PolicyFact {
    value: string;
    note?: string;
}
/** A word after the policy's name: what it is attached as, or its state. */
interface PolicyTag {
    /** `Built-in`, `Job`, `Cap`, `Job and cap`, `Detached`. */
    label: string;
    tone?: "muted" | "warning" | "destructive";
}
/** One model, or the rest of them, at the level the policy gives it. */
interface PolicyRead {
    /** `airways › AirRoutes`, `every other model`, `every model of every Graph you own`. */
    target: string;
    level: FieldLevel;
    /** Lower when sent: the cap's level, where it is stricter than the job's (`Readable` in the job → `Metadata only` when sent). */
    sent?: FieldLevel;
    /** Muted, after: `sent as stand-ins, AUTHOR_NAME_1`. */
    note?: string;
}
/** One file path at the access the policy gives it. */
interface PolicyFile {
    /** `case-store › reports/**`. */
    path: string;
    access: FileAccess;
    /** Lower when sent: the cap's. */
    sent?: FileAccess;
}
/** The MCP tools the policy's agents may call, each with its switch. */
interface PolicyCalls {
    tools?: {
        name: string;
        state: "on" | "off" | "asks";
    }[];
    /** Invana's own tools, which every policy allows. */
    own?: boolean;
}
/** Where the assistant's LLM steps go, and the cap that limits them there. */
interface PolicySendsTo {
    /** The LLM provider: `anthropic-main`. */
    destination: string;
    /** `claude-sonnet-5-5`. */
    model: string;
    where?: "cloud" | "private";
    /** The policy attached to it as its cap: `Cloud safe`, `this policy`. */
    cap?: string;
    /** It has no cap, so nothing may be sent there: said in the destructive colour. */
    uncapped?: boolean;
    /** Muted, after: `stays in your network`, `gets no field`. */
    note?: string;
}
/** Why the assistant cannot work under this policy, or a change it should know of, shown before the rows. */
interface PolicyWarning {
    /**
     * `no-job`: no policy is the agent's job, every step is refused. `no-cap`: where it sends has no cap,
     * every LLM step is refused. `detached`: it was detached during this conversation. `changed`: a new
     * version applies from now. `not-covered`: it names no model of this Graph.
     */
    kind: "no-job" | "no-cap" | "detached" | "changed" | "not-covered";
    title?: string;
    message: string;
}
/**
 * What a policy lets the assistant read, call and send, as JSON: every value
 * already worded by the caller. A field left out is a row not drawn.
 *
 * Disclosure only: what may leave, and to where. The scope a read runs in — its
 * models, types and records — is the World's ({@link WorldDefinitionData}), and
 * never repeated here. Who else uses the policy, and its history, are Access's.
 */
interface PolicyDefinitionData {
    name: string;
    tags?: PolicyTag[];
    description?: string;
    /** `Changed 2 Dec by you · v4`. */
    meta?: string;
    warning?: PolicyWarning;
    /** The cap is stricter than the job here: the rows show both sides. */
    capLowers?: {
        title?: string;
        message: string;
    };
    /** Each model's level. */
    reads?: PolicyRead[];
    /** Which records, per type, with what the engine counted. */
    records?: TypeConditions[];
    /** File paths; an empty list reads "none". */
    files?: PolicyFile[];
    calls?: PolicyCalls;
    sendsTo?: PolicySendsTo;
    /** A limit this conversation set: it can lower, never raise. */
    lowered?: PolicyFact;
    /** The Graphs it covers, shown only when it does not cover this one. */
    graphs?: PolicyFact;
    action?: DefinitionAction;
}
interface PolicyDefinitionProps extends PolicyDefinitionData, Omit<React$1.HTMLAttributes<HTMLElement>, "children"> {
    /** The foot link, and the `open in Access` of records cut short. */
    onAction?: (id: string) => void;
}
/**
 * What a policy lets the assistant read, call and send — the job of the agent
 * answering, under the cap of where it sends — as a card: its name and tags, a
 * state that stops the assistant first, then a row for each thing the policy
 * uses (each model's level, which records, files, tools, where it sends and the
 * cap there, a limit this conversation set) and a link to Access.
 *
 * Disclosure, not scope: what may leave, and to where. The scope a read runs in
 * is a World's, drawn by {@link WorldDefinition} on the same base; the two sit
 * side by side ("Reads in 🧭 World · under 🛡 Policy") and never repeat each
 * other. A run's refusal is not drawn here: the conversation's `RefusalCard`
 * says it. Read-only and engine-free ({@link PolicyDefinitionData}).
 * {@link PolicyChip} opens it in a popover.
 */
declare const PolicyDefinition: React$1.ForwardRefExoticComponent<PolicyDefinitionProps & React$1.RefAttributes<HTMLElement>>;

interface PolicyChipProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> {
    /** The policy it names. Its `name` is the chip's text. */
    policy: PolicyDefinitionData;
    /** Steps it refused in this conversation, drawn as a count. */
    blocked?: number;
    /** `inline`: borderless, in a line of text ("under …"), the default. `board`: outlined. */
    variant?: "board" | "inline";
    /** Which edge of the chip the definition lines up with. */
    align?: "start" | "end";
    /** The definition's link. The popover closes as it fires. */
    onAction?: (id: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
/**
 * The policy the assistant works under, read-only: 🛡, its name, where it
 * sends (Private or Cloud) and how many steps it blocked — so a reader who
 * never clicks still sees whether anything leaves. A click (or Enter, or a
 * tap) opens its {@link PolicyDefinition}; a state that stops the assistant
 * tints the chip.
 */
declare const PolicyChip: React$1.ForwardRefExoticComponent<PolicyChipProps & React$1.RefAttributes<HTMLButtonElement>>;

/** A row's value and a muted note after it: `AirRoutes · NewsArticles` · `2 of 4 models`. */
interface WorldFact {
    value: string;
    /** Muted, after a ` · `. */
    note?: string;
}
/** A box in degrees. A `west` east of its `east` crosses the antimeridian. */
interface WorldBox {
    west: number;
    south: number;
    east: number;
    north: number;
}
/** Where the World is: a box (drawn on a small map), regions, or both. */
interface WorldPlace {
    box?: WorldBox;
    /** Region values, as the region field holds them: `["GB", "IE"]`. */
    regions?: string[];
    /** Muted, after the box or regions on the same line. */
    note?: string;
    /** The field each type is read by, on a muted line of its own: `airport by country · route by origin_country`. */
    fields?: string;
}
/** The World's time window, worded by the caller: `1 Oct – 31 Dec 2026`. */
interface WorldTime {
    window: string;
    /** Muted, after the window: `UTC`, `UTC · airport by opened`. */
    note?: string;
    /** The field each type is read by, on a muted line of its own. */
    fields?: string;
}
/** Why the World cannot answer, shown before its rows. */
interface WorldWarning {
    /** `broken`: a field it reads is gone and every read is refused. `too-large`: a neighbourhood hit its cap and returned nothing. */
    kind: "broken" | "too-large";
    /** Bold, first: `route.since is gone`, `Too large:`. */
    title: string;
    message: string;
}
/**
 * What a World is, as JSON: every value already worded by the caller. The kit
 * counts and formats nothing the engine owns. A field left out is a row not drawn.
 *
 * Scope only: what a read is about. What may leave it — a field's level, the LLM
 * and its cap — is a policy's ({@link PolicyDefinitionData}), and never shown here.
 */
interface WorldDefinitionData {
    name: string;
    description?: string;
    /** What it holds, as the engine counted it: `Holds 38 aircraft · 412 crew · counted 10:02`. */
    holds?: string;
    warning?: WorldWarning;
    /** The models it sees. */
    sees?: WorldFact;
    /** The types of a seen model it leaves out. They set no level: that is a policy's word. */
    leavesOut?: WorldFact;
    time?: WorldTime;
    place?: WorldPlace;
    /** What a record with no value for a filter does: `kept: a record with no date stays in`. */
    missing?: string;
    /** Types no filter reads: `country, continent` · `no time field`. */
    unfiltered?: WorldFact;
    /** Conditions per type. Up to 4 lines for each of 2 types show; the rest is counted. */
    where?: TypeConditions[];
    /** A neighbourhood's seed: `airport where code = DUB`. */
    around?: WorldFact;
    /** How far it reaches: `2 hops · both ways · over route`. */
    reach?: WorldFact;
    /** The neighbourhood's cap: `5,000 members`. */
    cap?: WorldFact;
    action?: DefinitionAction;
}
interface WorldDefinitionProps extends WorldDefinitionData, Omit<React$1.HTMLAttributes<HTMLElement>, "children"> {
    /** The foot link, and the `open in Model` of conditions cut short. */
    onAction?: (id: string) => void;
}
/**
 * What a World is about — the filtered subgraph of a Graph every read in it
 * runs in — as a card: its name and what it holds, a warning if it cannot
 * answer, then one row for each thing the World uses (models, types left out,
 * time, place with a box on a small map, missing values, unfiltered types,
 * conditions, a neighbourhood) and a link to where it is edited.
 *
 * Scope, not access: a World limits what a read is about, never what a reader
 * or an LLM gets — that is a policy's, drawn by {@link PolicyDefinition} on the
 * same base. Read-only and engine-free: every value arrives worded
 * ({@link WorldDefinitionData}). {@link WorldChip} opens it in a popover.
 */
declare const WorldDefinition: React$1.ForwardRefExoticComponent<WorldDefinitionProps & React$1.RefAttributes<HTMLElement>>;

interface WorldChipProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> {
    /** The World it names. Its `name` is the chip's text. */
    world: WorldDefinitionData;
    /** `board`: outlined, beside a board's other chips. `inline`: borderless, in a line of text ("Reads in …"). */
    variant?: "board" | "inline";
    /** Which edge of the chip the definition lines up with. */
    align?: "start" | "end";
    /** The definition's link. The popover closes as it fires. */
    onAction?: (id: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
/**
 * A World's name, read-only: the World a board reads, or the one an answer
 * read in. 🧭 and the name, with no chevron, because it does not switch
 * anything. A click (or Enter, or a tap) opens its {@link WorldDefinition}
 * below it; the chip stays lit while it is open. A broken World tints it.
 */
declare const WorldChip: React$1.ForwardRefExoticComponent<WorldChipProps & React$1.RefAttributes<HTMLButtonElement>>;

/**
 * The five core features as a walkthrough: what each is, three numbered pointers, where it lives in
 * Invana, and its example.
 *
 * The ids and names are the repository README's Core features; nothing else of it is restated here.
 * Each pointer's position is the number on the part of the example that shows it.
 */

interface Pointer {
    /** The bold name: the thing to do or find. */
    name: string;
    /** What it does. */
    text: string;
}
interface Feature {
    /** Stable key: the anchor a site links to. */
    id: string;
    /** A stepper's label. */
    short: string;
    /** The README's feature name. */
    title: string;
    /** Where it lives in Invana, shown over the title and on the example. */
    where: string;
    /** One sentence on what it is. */
    what: string;
    /** Three, in the order of the numbers on the example. */
    pointers: [Pointer, Pointer, Pointer];
    Example: ComponentType;
}
declare const FEATURES: Feature[];

type TypographyPreProps = React$1.HTMLAttributes<HTMLPreElement>;
declare const TypographyPre: React$1.ForwardRefExoticComponent<TypographyPreProps & React$1.RefAttributes<HTMLPreElement>>;

type TypographyListProps = React$1.HTMLAttributes<HTMLUListElement>;
declare const TypographyList: React$1.ForwardRefExoticComponent<TypographyListProps & React$1.RefAttributes<HTMLUListElement>>;

type TypographyMutedProps = React$1.HTMLAttributes<HTMLParagraphElement>;
declare const TypographyMuted: React$1.ForwardRefExoticComponent<TypographyMutedProps & React$1.RefAttributes<HTMLParagraphElement>>;

type TypographySmallProps = React$1.HTMLAttributes<HTMLElement>;
declare const TypographySmall: React$1.ForwardRefExoticComponent<TypographySmallProps & React$1.RefAttributes<HTMLElement>>;

type TypographyLargeProps = React$1.HTMLAttributes<HTMLDivElement>;
declare const TypographyLarge: React$1.ForwardRefExoticComponent<TypographyLargeProps & React$1.RefAttributes<HTMLDivElement>>;

type TypographyLeadProps = React$1.HTMLAttributes<HTMLParagraphElement>;
declare const TypographyLead: React$1.ForwardRefExoticComponent<TypographyLeadProps & React$1.RefAttributes<HTMLParagraphElement>>;

type TypographyInlineCodeProps = React$1.HTMLAttributes<HTMLElement>;
declare const TypographyInlineCode: React$1.ForwardRefExoticComponent<TypographyInlineCodeProps & React$1.RefAttributes<HTMLElement>>;

type TypographyBlockquoteProps = React$1.BlockquoteHTMLAttributes<HTMLQuoteElement>;
declare const TypographyBlockquote: React$1.ForwardRefExoticComponent<TypographyBlockquoteProps & React$1.RefAttributes<HTMLQuoteElement>>;

type TypographyPProps = React$1.HTMLAttributes<HTMLParagraphElement>;
declare const TypographyP: React$1.ForwardRefExoticComponent<TypographyPProps & React$1.RefAttributes<HTMLParagraphElement>>;

type TypographyH6Props = React$1.HTMLAttributes<HTMLHeadingElement>;
declare const TypographyH6: React$1.ForwardRefExoticComponent<TypographyH6Props & React$1.RefAttributes<HTMLHeadingElement>>;

type TypographyH5Props = React$1.HTMLAttributes<HTMLHeadingElement>;
declare const TypographyH5: React$1.ForwardRefExoticComponent<TypographyH5Props & React$1.RefAttributes<HTMLHeadingElement>>;

type TypographyH4Props = React$1.HTMLAttributes<HTMLHeadingElement>;
declare const TypographyH4: React$1.ForwardRefExoticComponent<TypographyH4Props & React$1.RefAttributes<HTMLHeadingElement>>;

type TypographyH3Props = React$1.HTMLAttributes<HTMLHeadingElement>;
declare const TypographyH3: React$1.ForwardRefExoticComponent<TypographyH3Props & React$1.RefAttributes<HTMLHeadingElement>>;

type TypographyH2Props = React$1.HTMLAttributes<HTMLHeadingElement>;
declare const TypographyH2: React$1.ForwardRefExoticComponent<TypographyH2Props & React$1.RefAttributes<HTMLHeadingElement>>;

type TypographyH1Props = React$1.HTMLAttributes<HTMLHeadingElement>;
declare const TypographyH1: React$1.ForwardRefExoticComponent<TypographyH1Props & React$1.RefAttributes<HTMLHeadingElement>>;

declare const Typography: {
    H1: React$1.ForwardRefExoticComponent<TypographyH1Props & React$1.RefAttributes<HTMLHeadingElement>>;
    H2: React$1.ForwardRefExoticComponent<TypographyH2Props & React$1.RefAttributes<HTMLHeadingElement>>;
    H3: React$1.ForwardRefExoticComponent<TypographyH3Props & React$1.RefAttributes<HTMLHeadingElement>>;
    H4: React$1.ForwardRefExoticComponent<TypographyH4Props & React$1.RefAttributes<HTMLHeadingElement>>;
    H5: React$1.ForwardRefExoticComponent<TypographyH5Props & React$1.RefAttributes<HTMLHeadingElement>>;
    H6: React$1.ForwardRefExoticComponent<TypographyH6Props & React$1.RefAttributes<HTMLHeadingElement>>;
    P: React$1.ForwardRefExoticComponent<TypographyPProps & React$1.RefAttributes<HTMLParagraphElement>>;
    Blockquote: React$1.ForwardRefExoticComponent<TypographyBlockquoteProps & React$1.RefAttributes<HTMLQuoteElement>>;
    Code: React$1.ForwardRefExoticComponent<TypographyInlineCodeProps & React$1.RefAttributes<HTMLElement>>;
    Lead: React$1.ForwardRefExoticComponent<TypographyLeadProps & React$1.RefAttributes<HTMLParagraphElement>>;
    Large: React$1.ForwardRefExoticComponent<TypographyLargeProps & React$1.RefAttributes<HTMLDivElement>>;
    Small: React$1.ForwardRefExoticComponent<TypographySmallProps & React$1.RefAttributes<HTMLElement>>;
    Muted: React$1.ForwardRefExoticComponent<TypographyMutedProps & React$1.RefAttributes<HTMLParagraphElement>>;
    List: React$1.ForwardRefExoticComponent<TypographyListProps & React$1.RefAttributes<HTMLUListElement>>;
    Pre: React$1.ForwardRefExoticComponent<TypographyPreProps & React$1.RefAttributes<HTMLPreElement>>;
};

interface UseOverflowItemsOptions {
    /** How many items the strip renders. */
    count: number;
    /**
     * Off when false: nothing is measured, nothing folds, and the hook costs a
     * consumer nothing but a ref it can ignore. This is what keeps `overflow` an
     * opt-in on every component that wires the hook up.
     */
    enabled?: boolean;
    /**
     * An index that must never fold — the selected tab. A strip whose active
     * item has folded reads as having no selection at all, and arrowing onto a
     * folded tab is what brings it back (the new active index is pinned, so the
     * next fit keeps it).
     */
    pinnedIndex?: number;
    /**
     * Width to keep free for the overflow trigger, in px. Only charged when
     * something actually folds — see `fit`.
     */
    reserve?: number;
}
interface UseOverflowItemsResult {
    /** Attach to the element whose width is the budget. */
    containerRef: React$1.RefCallback<HTMLElement>;
    /** Attach to item `index`. Stable per index, so items don't re-attach. */
    itemRef: (index: number) => React$1.RefCallback<HTMLElement>;
    /** Indices that do not fit, ascending. Identity is stable while unchanged. */
    hiddenIndices: readonly number[];
    /** `true` when item `index` should not be rendered on the strip. */
    isHidden: (index: number) => boolean;
}
/**
 * Measure a horizontal strip and report which of its items do not fit.
 *
 * The hook owns **only the arithmetic**. It renders nothing, knows nothing
 * about tabs, nav items or menus, and takes no opinion on what a consumer does
 * with the overflow — `NavItems` folds it into a `…` dropdown, but a
 * breadcrumb could collapse it to an ellipsis and a toolbar could drop it
 * entirely. That is the whole reason it is a hook and not a prop on one
 * component: the three strips in this kit render through three different
 * components and share no markup.
 *
 * **How it measures.** An item that has been folded has no box to measure, so
 * the hook caches each item's natural width the last time it was on the strip
 * and plans with that. The first render therefore lays every item out — that
 * pass is what fills the cache — and the fold is applied in a layout effect,
 * before the browser paints, so there is no flash of an overflowing strip.
 *
 * **How it avoids looping.** Folding changes the DOM, which fires the observers
 * again; the result only reaches React when the index list actually differs,
 * and widths are cached only from items that are currently laid out (a
 * `display:none` item reports `0`, which would otherwise poison the cache).
 *
 * @example
 * ```tsx
 * const { containerRef, itemRef, hiddenIndices, isHidden } = useOverflowItems({
 *   count: items.length,
 *   enabled: overflow,
 *   pinnedIndex: items.findIndex((i) => i.key === activeKey),
 * });
 *
 * <div ref={containerRef} className="flex min-w-0 flex-1 items-center gap-1">
 *   {items.map((item, i) =>
 *     isHidden(i) ? null : <button key={item.key} ref={itemRef(i)}>{item.label}</button>
 *   )}
 *   {hiddenIndices.length > 0 && <OverflowMenu items={hiddenIndices.map((i) => items[i])} />}
 * </div>
 * ```
 */
declare function useOverflowItems({ count, enabled, pinnedIndex, reserve, }: UseOverflowItemsOptions): UseOverflowItemsResult;

/**
 * Where a menu, popover or dialog mounts: the element the browser shows full
 * screen, if one is, else `null` — the document body, Radix's default.
 *
 * In full screen the browser draws only that element and what is inside it,
 * so content portalled to the body would open invisibly. Every kit component
 * that portals passes this as its `container`.
 */
declare function usePortalContainer(): HTMLElement | null;

export { ACCESS_LADDERS, ANNOTATION_COLOR, AbsenceNote, type AbsenceNoteProps, type AbsenceReason, type AccessLadder, type AccessLevel, AccessLevelBadge, type AccessLevelBadgeProps, AccessLevelPicker, type AccessLevelPickerProps, type AccessRung, type AccessTone, Accordion, AccordionContent, AccordionItem, AccordionTrigger, AddressChip, type AddressChipProps, type AddressTone, AgentChip, type AgentChipProps, AgentHeader, type AgentHeaderProps, Alert, AlertDescription, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, AlertTitle, type AnnotationAuthor, AnnotationCard, type AnnotationCardProps, type AnnotationCardValue, type AnnotationColor, type AnnotationKind, AnnotationRow, type AnnotationRowProps, AppStatusBar, type AppStatusBarProps, type AppliedFilter, AppliedFilters, type AppliedFiltersProps, type ApprovalArgument, ApprovalCard, type ApprovalCardProps, type ApprovalState, type Artifact, ArtifactCard, type ArtifactCardProps, ArtifactTable, type ArtifactTableProps, type AuthorKind, AuthorMark, type AuthorMarkProps, type AuthorTone, Avatar, AvatarFallback, AvatarGroup, type AvatarGroupProps, AvatarImage, type AvatarProps, Badge, type BadgeProps, type BaseNavProps, type Bound, BoundChip, type BoundChipProps, type BoundPalette, BrandMark, type BrandMarkProps, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, ButtonGroup, ButtonGroupSeparator, ButtonGroupText, type ButtonProps, ButtonWithTooltip, type ButtonWithTooltipProps, CAST_ROLES, CannotAnswerCard, type CannotAnswerCardProps, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CardWithHeader, Carousel, type CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CastResolution, type CastRole, type CastSource, CastTable, type CastTableProps, CatalogCard, type CatalogCardProps, CatalogItem, type CatalogItemProps, CaveatNote, type CaveatNoteProps, ChatSession, ChatSessionActivityRow, type ChatSessionActivityRowProps, type ChatSessionActivityStatus, ChatSessionActivitySubLine, type ChatSessionActivitySubLineProps, ChatSessionCaret, ChatSessionComposer, type ChatSessionComposerProps, ChatSessionContextChip, type ChatSessionContextChipProps, ChatSessionDisclosure, ChatSessionDisclosureCode, type ChatSessionDisclosureProps, ChatSessionDisclosureSteps, type ChatSessionDisclosureStepsProps, ChatSessionMessage, type ChatSessionMessageAction, ChatSessionMessageOptions, type ChatSessionMessageOptionsProps, type ChatSessionMessageProps, type ChatSessionMessageRole, type ChatSessionMessageStatus, ChatSessionProgressLine, type ChatSessionProgressLineProps, ChatSessionPromptRow, type ChatSessionPromptRowProps, type ChatSessionProps, ChatSessionStatusBar, type ChatSessionStatusBarProps, ChatSessionTaskGroup, type ChatSessionTaskGroupProps, ChatSessionTaskRow, type ChatSessionTaskRowProps, type ChatSessionTaskStatus, CheckResult, type CheckResultProps, CitationList, type CitationListProps, CitationMarker, CitationRow, type CitationRowProps, ClampedText, type ClampedTextProps, ClarifyActions, type ClarifyActionsProps, ClarifyCard, type ClarifyCardProps, ClarifyFootnote, type ClarifyFootnoteProps, type ClarifyOption, type ClarifyQuestion, type ClarifyState, Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut, type ConditionTree, ConfirmDelete, type ConfirmDeleteBlocker, type ConfirmDeleteGoesWith, ConfirmDeleteInline, type ConfirmDeleteInlineProps, type ConfirmDeleteProps, ContextBar, type ContextBarProps, DataReach, type DataReachModel, type DataReachProps, type DeclaredAxes, type DefinitionAction, DiagnosisCard, type DiagnosisCardProps, Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, DiffList, type DiffListProps, type DiffOp, DiffRow, type DiffRowProps, DotRating, type DotRatingProps, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuItemDescription, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, type EgressClass, EgressList, type EgressListProps, EmissionBody, EmissionCard, type EmissionCardProps, EmissionHeader, type EmissionHeaderProps, type EmissionKind, EmptyState, EmptyStateLock, type EmptyStateLockProps, type EmptyStateProps, ErrorBoundary, type ErrorBoundaryProps, type ExchangeOption, ExchangeRecord, type ExchangeRecordProps, ExpandToggle, type ExpandToggleProps, type ExpandedKeys, Eyebrow, type EyebrowProps, FEATURES, type Feature, type FieldLevel, type FileAccess, FilterBar, type FilterBarProps, FilterChip, type FilterChipOption, type FilterChipProps, FloatingPanel, type FloatingPanelProps, Gantt, type GanttBar, type GanttBracket, GanttDetailCard, type GanttDetailCardProps, type GanttDetailProps, type GanttInstant, type GanttProps, type GanttRow, type GanttSeam, type GanttStatus, HoverCard, HoverCardContent, HoverCardTrigger, Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle, Kbd, KbdGroup, KindChip, type KindChipProps, type KnownAddressTone, type KnownBound, type KnownDiffOp, type KnownLayer, type KnownMetricTone, type KnownParticipantVerdict, type KnownRunKind, type KnownRunStatus, type KnownTerminalLevel, type Layer, LayerChip, type LayerChipProps, type LayerPaint, type LayerPalette, LayerSection, type LayerSectionProps, Legend, LegendItem, type LegendItemProps, type LegendProps, type LegendSwatchKind, LensRow, type LensRowProps, type LensUsage, Link, type LinkProps, LogCard, type LogCardProps, type LogFloor, type LogLine, MarkChip, type MarkChipProps, type MarkTone, type MatchCandidate, MatchPreview, type MatchPreviewProps, MenuItem, type MenuItemProps, Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarPortal, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger, MetricGrid, type MetricGridProps, MetricTile, type MetricTileProps, type MetricTone, MultiFilterChip, type MultiFilterChipProps, type Narrowing, NavBase, NavDialog, type NavDialogGroup, type NavDialogItem, type NavDialogProps, NavHorizontal, type NavHorizontalItem, NavHorizontalItems, type NavHorizontalItemsProps, type NavHorizontalProps, type NavItemConfig, NavItems, type NavItemsProps, type NavItemsVariant, type NavMenuItem, type NavSection, NavVertical, type NavVerticalGroup, type NavVerticalHeader, type NavVerticalItem, NavVerticalItems, type NavVerticalItemsProps, type NavVerticalProps, type NavVerticalToggle, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport, NestedMenu, type NestedMenuProps, type Origin, OriginBadge, type OriginBadgeProps, OverflowMenu, type OverflowMenuItem, type OverflowMenuProps, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PanelBox, type PanelBoxProps, PanelContent, type PanelContentProps, PanelStack, type PanelStackHandle, type PanelStackProps, type PanelStackSection, ParticipantRow, type ParticipantRowProps, type ParticipantVerdict, PlayButton, type Pointer, type PolicyCalls, PolicyChip, type PolicyChipProps, PolicyDefinition, type PolicyDefinitionData, type PolicyDefinitionProps, type PolicyFact, type PolicyFile, type PolicyRead, type PolicySendsTo, type PolicyTag, type PolicyWarning, Popover, PopoverContent, PopoverTrigger, Presenter, type PresenterProps, type PresenterStep, Progress, ProgressRing, type ProgressRingProps, type ProgressRingSize, PropertyList, type PropertyListProps, PropertyRow, type PropertyRowProps, ProposalCard, type ProposalCardProps, Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoiceDescription, type QuestionnaireChoiceFigure, type QuestionnaireChoiceProps, QuestionnaireChoiceTitle, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, type QuestionnaireFigureTone, QuestionnaireInput, type QuestionnaireInputProps, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireProgressBar, QuestionnaireSkip, QuestionnaireSubmit, QuestionnaireTitle, RatingControl, type RatingControlProps, RecordHeader, type RecordHeaderCrumb, type RecordHeaderProps, RecordPager, type RecordPagerProps, RedactedValue, type RedactedValueProps, RefusalCard, type RefusalCardProps, RepairNote, type RepairNoteProps, ResizableHandle, ResizablePanel, ResizablePanelGroup, ResourceChip, type ResourceChipProps, type ResourceTag, type ResourceTagTone, RetryNote, type RetryNoteProps, RichSelect, type RichSelectAction, type RichSelectOption, type RichSelectProps, type RichSelectToggle, type RuleEgress, type RuleProperties, RuleRow, type RuleRowProps, type RuleSelect, type RunKind, RunRow, type RunRowProps, type RunStatus, RunStatusText, type RunStatusTextProps, ScopeLine, type ScopeLineChoice, type ScopeLinePart, type ScopeLineProps, ScrollArea, ScrollBar, type SearchCard, SearchCards, type SearchCardsProps, type SearchChip, SearchDialog, SearchDialogInput, type SearchDialogInputProps, type SearchDialogProps, type SearchFilterItem, SearchFilters, type SearchFiltersProps, SearchFooter, type SearchFooterProps, SearchGroup, type SearchGroupProps, type SearchHint, SearchInput, type SearchInputProps, type SearchInputSize, SearchItem, type SearchItemProps, SearchList, type SearchListProps, SearchPalette, type SearchPaletteGroup, type SearchPaletteProps, type SearchPaletteRow, type SearchPaletteSuggested, SearchPreview, type SearchPreviewProps, SearchScope, type SearchScopeProps, SearchSuggested, type SearchSuggestedProps, type SearchSuggestion, SectionHeader, type SectionHeaderProps, SegmentedControl, type SegmentedControlProps, type SegmentedOption, type SegmentedTone, Separator, SessionTag, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, Skeleton, type SliceLine, SliceSummary, type SliceSummaryProps, Spinner, Stack, type StackProps, StageTrail, type StageTrailProps, type StageTrailStep, StatusDot, type StatusDotProps, StatusIcon, type StatusIconProps, type StatusIconState, StepList, type StepListProps, type StepListStep, type Stepper, StepperControls, type StepperControlsProps, StepperDots, type StepperDotsProps, type TabConfig, TabbedPanel, type TabbedPanelProps, Table, TableBody, TableCaption, TableCell, type TableDensity, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, type TabsVariant, TaskNode, type TaskNodeProps, type TaskNodeTag, type TemplateOption, TemplatePicker, type TemplatePickerProps, Terminal, type TerminalLevel, TerminalLine, type TerminalLineKind, type TerminalLineProps, type TerminalProps, type TextTone, TimelineEntry, type TimelineEntryProps, TimelineFooter, type TimelineFooterProps, TimelineList, type TimelineListProps, TimelineSection, type TimelineSectionProps, type TimelineVariant, Toaster, Toggle, ToggleGroup, ToggleGroupItem, ToolCallCard, type ToolCallCardProps, type ToolCallFact, type ToolCallGroup, type ToolCallRecord, type ToolCallStatus, Toolbar, type ToolbarAction, type ToolbarItem, type ToolbarProps, type ToolbarSeparator, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, type TouchItem, TouchStrip, type TouchStripProps, Tour, type TourController, type TourProps, type TourReference, type TourStep, TraceGate, type TraceGateProps, TraceList, type TraceListProps, TraceLoop, type TraceLoopProps, TraceStep, type TraceStepProps, TreeItem, TreeView, type TreeViewProps, type TypeConditions, Typography, TypographyBlockquote, type TypographyBlockquoteProps, TypographyH1, type TypographyH1Props, TypographyH2, type TypographyH2Props, TypographyH3, type TypographyH3Props, TypographyH4, type TypographyH4Props, TypographyH5, type TypographyH5Props, TypographyH6, type TypographyH6Props, TypographyInlineCode, type TypographyInlineCodeProps, TypographyLarge, type TypographyLargeProps, TypographyLead, type TypographyLeadProps, TypographyList, type TypographyListProps, TypographyMuted, type TypographyMutedProps, TypographyP, type TypographyPProps, TypographyPre, type TypographyPreProps, TypographySmall, type TypographySmallProps, UnderDevelopment, type UnderDevelopmentProps, type UseExpandedKeysOptions, type UseOverflowItemsOptions, type UseOverflowItemsResult, type UseStepperOptions, type UseTourOptions, type Verdict, Workbook, type WorkbookAction, type WorkbookPage, type WorkbookPageMenuItem, type WorkbookProps, type WorldBox, WorldChip, type WorldChipProps, WorldDefinition, type WorldDefinitionData, type WorldDefinitionProps, type WorldFact, type WorldPlace, type WorldTime, type WorldWarning, accessRung, agentChipVariants, avatarVariants, badgeVariants, buttonGroupVariants, buttonVariants, chatSessionGutterClass, cn, describeSlice, formatRecords, initialsOf, layerLabel, layerPaint, linkVariants, monogram, navigationMenuTriggerStyle, readSearchPrefix, ICON as runStatusIcons, TONE as runStatusTones, split as splitAddress, stackVariants, statusDotVariants, statusIconVariants, summarizeReach, toggleVariants, toneText, useExpandedKeys, useOverflowItems, usePortalContainer, useSidebar, useStepper, useTour };
