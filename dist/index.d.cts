import * as React$1 from 'react';
import * as react_hook_form from 'react-hook-form';
import { FieldValues, FieldPath, ControllerProps, RegisterOptions, Control, UseFormReturn } from 'react-hook-form';
export { Control, DefaultValues, FieldValues, Mode, SubmitHandler, UseFormReturn, useForm } from 'react-hook-form';
import * as LabelPrimitive from '@radix-ui/react-label';
import * as SelectPrimitive from '@radix-ui/react-select';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as SliderPrimitive from '@radix-ui/react-slider';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import { Button } from '@invana/ui';

declare const Form: <TFieldValues extends FieldValues, TContext = any, TTransformedValues = TFieldValues>({ children, watch, getValues, getFieldState, setError, clearErrors, setValue, setValues, trigger, formState, resetField, reset, handleSubmit, unregister, control, register, setFocus, subscribe, }: react_hook_form.FormProviderProps<TFieldValues, TContext, TTransformedValues>) => React$1.JSX.Element;
/** Binds one field of the form to a control and gives the pieces around it (label, help, message) its name. */
declare const FieldController: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ ...props }: ControllerProps<TFieldValues, TName>) => React$1.JSX.Element;
declare const useFormField: () => {
    invalid: boolean;
    isDirty: boolean;
    isTouched: boolean;
    isValidating: boolean;
    error?: react_hook_form.FieldError;
    id: string;
    name: string;
    formItemId: string;
    formDescriptionId: string;
    formMessageId: string;
};
declare const FormItem: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const FormLabel: React$1.ForwardRefExoticComponent<Omit<LabelPrimitive.LabelProps & React$1.RefAttributes<HTMLLabelElement>, "ref"> & React$1.RefAttributes<HTMLLabelElement>>;
declare const FormControl: React$1.ForwardRefExoticComponent<Omit<React$1.HTMLAttributes<HTMLElement> & {
    children?: React$1.ReactNode;
} & React$1.RefAttributes<HTMLElement>, "ref"> & React$1.RefAttributes<HTMLElement>>;
declare const FormDescription: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLParagraphElement> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const FormMessage: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLParagraphElement> & React$1.RefAttributes<HTMLParagraphElement>>;

type LabelPosition = 'side' | 'top';
/**
 * Field density.
 * - `xs` — the densest: 22px controls, for a field inside a chip or a table cell.
 * - `sm` — dense: 26px controls, for an inspector or a side panel.
 * - `md` — the default: 32px controls, for settings and most forms.
 * - `lg` — roomy: 40px controls, for a primary create page.
 */
type FieldSize = 'xs' | 'sm' | 'md' | 'lg';
type FieldType = 'text' | 'password' | 'textarea' | 'number' | 'boolean' | 'checkbox' | 'radio' | 'color' | 'select' | 'icon' | 'keyvalue' | 'date' | 'file' | 'custom';
/**
 * One row of a `keyvalue` field. The field's value is an array of these — not a
 * map — so a blank or repeated key survives while it is being typed.
 */
/**
 * What a `custom` field's `render` receives: the field's value and a way to change it, wired to
 * the form. The label, help text and error around it are the generator's; the widget is yours.
 */
type CustomFieldProps = {
    /** The id the label points at; put it on the control. */
    id?: string;
    value: unknown;
    onChange: (value: unknown) => void;
    disabled?: boolean;
};
type KeyValueEntry = {
    key: string;
    value: string;
};
/** Widget used to render a single `boolean` field. Defaults to `switch`. */
type BooleanControl = 'switch' | 'checkbox';
/** Layout for the `radio` list and the multi-select `checkbox` group. */
type FieldOrientation = 'vertical' | 'horizontal';
type ColorPreset = {
    label: string;
    value: string;
    darkValue?: string;
};
/**
 * Small status pill rendered next to a field's label — the "on" / "active" /
 * "no editor" chips seen in inspector panels. `variant` maps to the `Badge`
 * component's variants and defaults to `secondary` (neutral grey). Use
 * `default` for the solid accent ("on") pill.
 */
/**
 * One choice of a `select`, `radio` or multi-select `checkbox` field. A
 * `description` is drawn as a muted line under a radio's label; `disabled`
 * shows the choice but stops it being picked (radio and select).
 */
type FieldOption = {
    label: string;
    value: string;
    description?: string;
    disabled?: boolean;
    /** A `select` choice's leading icon. */
    icon?: React$1.ElementType;
    /** A `select` choice's trailing content — a count or a status — pushed to the right. */
    badge?: React$1.ReactNode;
};
type FieldBadge = {
    label: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'soft';
};
type FieldConfig = {
    name: string;
    type: FieldType;
    label?: string;
    description?: string;
    placeholder?: string;
    /**
     * The choices of a `select`, `radio` or `checkbox` field. On a `text` field
     * they are suggestions offered as the value is typed; any value may still be entered.
     * On a `keyvalue` field they are the known keys, each `description` the kind
     * of value it takes (see `strictKeys`).
     */
    options?: FieldOption[];
    /**
     * Shows the field and its value but stops it being changed. The value is
     * still submitted. A `color` or `icon` field dims its label only.
     */
    disabled?: boolean;
    /**
     * Bounds of a `number` field. With both, it is a slider beside its number;
     * without, a typed number input that can carry a `unit` and an `aside`.
     */
    min?: number;
    max?: number;
    step?: number;
    group?: string;
    row?: string;
    presetColors?: ColorPreset[];
    /**
     * Widget for a single `boolean` field: `switch` (default) renders a toggle;
     * `checkbox` renders a compact inline `☑ label`. Ignored by non-boolean types.
     */
    control?: BooleanControl;
    /**
     * Wrap a `switch` boolean in a bordered, padded box. Defaults to `false`
     * (the switch renders inline). Ignored by non-boolean / `checkbox` fields.
     */
    boxed?: boolean;
    /**
     * Layout for `radio` and multi-select `checkbox` groups. Defaults to
     * `vertical`. Ignored by other types.
     */
    orientation?: FieldOrientation;
    /**
     * Initial value. A `string` for most fields, `boolean` for `boolean`, or a
     * `string[]` for a multi-select `checkbox` group.
     */
    defaultValue?: string | number | boolean | string[];
    /** Placeholders of a `keyvalue` row's two inputs. Default `Key` / `Value`. */
    keyPlaceholder?: string;
    valuePlaceholder?: string;
    /** The `keyvalue` field's add button. Default `Add`. */
    addLabel?: string;
    /** Shown by an empty `keyvalue` field. Default `None yet.` */
    emptyLabel?: string;
    /**
     * A `keyvalue` field takes only the keys in `options` — a type's keys in a
     * schema. Without it, `options` are offered and any key may be typed.
     */
    strictKeys?: boolean;
    /** Number of visible rows for `textarea` fields. */
    rows?: number;
    /**
     * Unit drawn at the end of a `text` or `number` input — `%`, `d`, `kg/ha`.
     * Display only; the value stays the bare number or text.
     */
    unit?: string;
    /**
     * A short note drawn at the end of a `text` or `number` input, after the
     * unit — `quoted 14 d` beside an observed lead time. Display only.
     */
    aside?: string;
    /** A `file` field: what may be picked, as `<input accept>` takes it — `image/*`, `.csv,.json`. */
    accept?: string;
    /** A `file` field: the most bytes one file may have. */
    maxBytes?: number;
    /** A `file` field: more than one file at a time. Its value is always a `File[]`. */
    multiple?: boolean;
    /** A `custom` field: draws the control. The value it holds goes through `onChange` like any other. */
    render?: (props: CustomFieldProps) => React$1.ReactNode;
    /**
     * Keep the label for screen readers and hide it on screen, for a control whose meaning is plain
     * from where it stands — a cell of a table, a filter in a toolbar.
     */
    hideLabel?: boolean;
    /** Put the caret in this field when it mounts — the one field a new record cannot do without. */
    autoFocus?: boolean;
    /** The `autocomplete` token a `text` or `password` input hands the browser — `username`, `current-password`. */
    autoComplete?: string;
    /**
     * How many grid columns the field spans on `md+` screens. Defaults to `1`.
     * The grid is two columns by default (see `ObjectField`'s `columns`), so
     * `colSpan: 2` makes a full-width field (textarea, long URI, …). A span
     * larger than the column count simply fills the row. Ignored below `md`,
     * where every field stacks full width.
     */
    colSpan?: number;
    /**
     * Extra classes merged onto the field's grid cell. Escape hatch for
     * per-field layout/spacing tweaks (custom width, ordering, margins, …)
     * without adding a dedicated prop for every case.
     */
    className?: string;
    /**
     * Extra classes merged onto the field's `<FormLabel>`. Escape hatch for
     * per-field label styling (padding, colour, weight, casing, the label→control
     * gap via margin, …) on top of the size-driven defaults.
     */
    labelClassName?: string;
    /**
     * Optional status pill rendered next to the field's label (e.g. an "on" /
     * "active" chip in an inspector row). See {@link FieldBadge}.
     */
    badge?: FieldBadge;
    /**
     * Validation, as react-hook-form's rules — `validate: (v) => v > 0 || 'Must
     * be above 0'`. The message shows under the field.
     */
    rules?: Omit<RegisterOptions<FieldValues>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>;
};
type RowConfig = {
    id: string;
    fields: string[];
};
/**
 * Per-group metadata for the section headers of a grouped `ObjectField`.
 * Groups are still discovered from each field's `group` value; this only
 * decorates the matching section header.
 */
type GroupConfig = {
    /** Matches the `group` value on fields. */
    id: string;
    /** Override the auto-humanized section label (e.g. `viewMode` → "View Mode"). */
    label?: string;
    /**
     * Extra status pills rendered in the section header, after the automatic
     * field-count badge. See {@link FieldBadge}.
     */
    badges?: FieldBadge[];
    /** Show the automatic field-count badge. Defaults to `true`. */
    showCount?: boolean;
};
interface ObjectFieldProps<T extends FieldValues = FieldValues> {
    /** `form.control` of the consumer's `useForm`, typed or not. */
    control: Control<T>;
    name: string;
    fields: FieldConfig[];
    rowConfig?: RowConfig[];
    /** Optional per-group header decoration (extra badges, label override). */
    groupConfig?: GroupConfig[];
    labelPosition?: LabelPosition;
    /** Field density. Defaults to `md`. */
    size?: FieldSize;
    /**
     * Number of columns in the field grid on `md+` screens. Defaults to `2`.
     * Increase it to build wider layouts that fields can span via `colSpan`.
     * Below `md` the grid always collapses to a single column.
     */
    columns?: number;
    /**
     * What the columns answer to. `viewport` (the default) is the grid of a
     * page: `columns` wide from `md` up. `container` is a form inside a card or
     * a chat turn, which is narrow on any screen: two columns once the form
     * itself is 280px wide, one below, and a lone last field takes the row.
     */
    fit?: 'viewport' | 'container';
    /**
     * How a field's `group` is drawn. `accordion` (the default) folds each
     * group under a header with its count — a settings panel. `section` sets
     * each under a small caps label and keeps it open — a short form in a card.
     */
    groupAs?: 'accordion' | 'section';
    /**
     * Called when a person changes a field — never when the form resets or sets a value in code —
     * with the field's name and its new value. For a form that applies each change as it is made.
     */
    onFieldChange?: (name: string, value: unknown) => void;
}

type AnyValue = any;
interface BaseFieldProps {
    label?: string;
    description?: string;
    placeholder?: string;
    value?: AnyValue;
    onChange?: (value: AnyValue) => void;
    options?: FieldOption[];
    /** Shows the value but stops it being changed. */
    disabled?: boolean;
    min?: number;
    max?: number;
    step?: number;
    presetColors?: ColorPreset[];
    defaultValue?: AnyValue;
    rows?: number;
    className?: string;
    labelClassName?: string;
    badge?: FieldBadge;
    labelPosition?: LabelPosition;
    size?: FieldSize;
    control?: BooleanControl;
    orientation?: FieldOrientation;
    /** Wrap a `switch` boolean in a bordered, padded box. Defaults to `false`. */
    boxed?: boolean;
    /** Unit at the end of a text or number input. */
    unit?: string;
    /** Note at the end of a text or number input, after the unit. */
    aside?: string;
    /** Put the caret in this field when it mounts. */
    autoFocus?: boolean;
    autoComplete?: string;
    accept?: string;
    maxBytes?: number;
    multiple?: boolean;
    render?: (props: CustomFieldProps) => React$1.ReactNode;
    /** A `keyvalue` row's placeholders, its add button and its empty line. */
    keyPlaceholder?: string;
    valuePlaceholder?: string;
    addLabel?: string;
    emptyLabel?: string;
    /** A `keyvalue` field takes only the keys in `options`. */
    strictKeys?: boolean;
}
declare const InputField: React$1.FC<BaseFieldProps>;
declare const PasswordField: React$1.FC<BaseFieldProps>;
declare const TextareaField: React$1.FC<BaseFieldProps>;
declare const SelectField: React$1.FC<BaseFieldProps>;
declare const BooleanField: React$1.FC<BaseFieldProps>;
declare const RadioField: React$1.FC<BaseFieldProps>;
declare const CheckboxGroupField: React$1.FC<BaseFieldProps>;
declare const ColorField: React$1.FC<BaseFieldProps>;
declare const NumberField: React$1.FC<BaseFieldProps>;
/** A calendar day, held as `YYYY-MM-DD` text. */
declare const DateField: React$1.FC<BaseFieldProps>;
/** A file drop area. The value is a `File[]`, whatever `multiple` says; the names show under it. */
declare const FileField: React$1.FC<BaseFieldProps>;
/** Any control the generator has no type for: its label, help text and error, around the `render` you give. */
declare const CustomField: React$1.FC<BaseFieldProps>;
declare const IconField: React$1.FC<BaseFieldProps>;
/**
 * The `keyvalue` field's own rule: each key once. Merged into the field's
 * `rules` by `ObjectField`, so a form with a repeated key does not submit.
 */
declare function uniqueKeys(value: unknown): true | string;
/**
 * A list of key → value rows — an element's properties, a request's headers.
 * Each row is a key, a value and a remove button. The value is a
 * `KeyValueEntry[]` in row order, blank keys included, so the consumer decides
 * what a blank key means when it saves.
 *
 * **Each key once.** A key that repeats one above it is refused at its row, and
 * the field's rule (`uniqueKeys`) keeps the form from submitting.
 *
 * **Known keys.** `options` are the keys this list expects — a type's keys in a
 * schema — each `description` the kind of value it takes, shown as the value's
 * placeholder. *Add* then lists the known keys not set yet. Without
 * `strictKeys` a key is typed, the known ones offered as it is, and *Add* ends
 * with *A key of your own*; a key outside `options` is tagged `new`. With
 * `strictKeys` a key is picked from `options` only (none listed: nothing can be
 * added), and a key already on the value that `options` lacks stays, tagged
 * `not in the model`.
 *
 * The rows need the width, so the label always sits above them, whatever
 * `labelPosition` the form uses.
 */
declare const KeyValueField: React$1.FC<BaseFieldProps>;
declare const ObjectField: <T extends FieldValues = FieldValues>({ control, name, fields, rowConfig, groupConfig, labelPosition, size, columns, fit, groupAs, onFieldChange, }: ObjectFieldProps<T>) => React$1.JSX.Element;
interface FormFieldExtensions {
    ObjectField: typeof ObjectField;
    Input: typeof InputField;
    Password: typeof PasswordField;
    Textarea: typeof TextareaField;
    Boolean: typeof BooleanField;
    Radio: typeof RadioField;
    CheckboxGroup: typeof CheckboxGroupField;
    Color: typeof ColorField;
    Number: typeof NumberField;
    Select: typeof SelectField;
    Icon: typeof IconField;
    KeyValue: typeof KeyValueField;
    Date: typeof DateField;
    File: typeof FileField;
    Custom: typeof CustomField;
}
type FormFieldType = typeof FieldController & FormFieldExtensions;
declare const FormField: FormFieldType;

interface SettingsPanelProps extends Omit<ObjectFieldProps, 'control'> {
    /**
     * The react-hook-form instance (from `useForm`). The panel renders its own
     * `<Form>` provider around the fields, so it is fully self-contained — no
     * external `<Form>` wrapper is required.
     */
    form: UseFormReturn<any>;
    /** Title shown above the fields (uppercase, muted — the panel heading). */
    title?: React$1.ReactNode;
    /** Extra classes merged onto the outer `Card` (e.g. a fixed width). */
    className?: string;
    /** Extra classes merged onto the scrollable `CardContent`. */
    contentClassName?: string;
    /**
     * Extra content rendered inside the form, after the fields — e.g. a footer
     * with Apply / Reset actions. Rendered within the `<Form>` provider so a
     * submit button has form context.
     */
    children?: React$1.ReactNode;
}
/**
 * A self-contained, form-driven settings / inspector panel: the card chrome, an
 * uppercase heading and the sectioned {@link ObjectField} accordion in a single
 * component. Consumers own their `useForm` and pass it in; everything else — the
 * `Card`, scroll region, `<Form>` provider, grouped accordions with count
 * badges and per-field status pills — is handled here.
 *
 * ```tsx
 * const form = useForm({ defaultValues });
 * <SettingsPanel title="Canvas Settings" form={form} name="canvas" fields={fields} />
 * ```
 *
 * All {@link ObjectFieldProps} (`name`, `fields`, `rowConfig`, `labelPosition`,
 * `size`, `columns`) are forwarded to the underlying `ObjectField`.
 */
declare function SettingsPanel({ form, title, className, contentClassName, children, ...objectField }: SettingsPanelProps): React$1.JSX.Element;

interface ColorSwatchesProps {
    value?: string;
    onChange?: (value: string) => void;
    presetColors?: ColorPreset[];
    defaultValue?: string;
}
declare const ColorSwatches: React$1.FC<ColorSwatchesProps>;

interface SliderNumberProps {
    value?: number;
    onChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    className?: string;
}
declare const SliderNumber: React$1.FC<SliderNumberProps>;

/** One icon a picker offers: its name and its outline drawn as one path on a 24×24 grid. */
interface IconOption {
    /** What `value` holds when this icon is picked; also what search matches. */
    name: string;
    /** SVG path data on a 24×24 viewBox, stroked like an outline icon set (Lucide). */
    path: string;
}
interface IconInputProps {
    /** The picked icon's name; unset when none is. */
    value?: string;
    /** Called with the picked name, or `undefined` when the clear action is used. */
    onChange?: (value: string | undefined) => void;
    /**
     * The icons to pick from, drawn from their paths. The caller owns the pictures, so the
     * picker and whatever draws the icon elsewhere show the same one. Without `icons` the
     * field is a plain text input for an icon name.
     */
    icons?: readonly IconOption[];
    /** What the trigger draws while no icon is picked (e.g. a default hexagon). */
    fallback?: IconOption;
    /** Label of an action that clears the pick (e.g. "Use the hexagon"); no action when absent. */
    clearLabel?: string;
    /** The trigger's accessible name, e.g. "Icon of airport". */
    label?: string;
    /** The search field's placeholder. */
    searchPlaceholder?: string;
    /** Controlled open state of the picker. */
    open?: boolean;
    /** Called when the picker opens or closes. */
    onOpenChange?: (open: boolean) => void;
    /** Initial open state when uncontrolled. */
    defaultOpen?: boolean;
    /** Classes on the trigger, e.g. a tint in the colour the icon is drawn in. */
    className?: string;
}
/** An icon drawn from its 24×24 path, in the current text colour. */
declare function IconGlyph({ path, className }: {
    path: string;
    className?: string;
}): React$1.JSX.Element;
/**
 * An icon field. Given `icons`, it is a picker: a trigger showing the picked icon (else the
 * `fallback`) opens a popover with a search, the icons in a grid, an optional clear action and
 * their count; a pick applies at once and closes it. Without `icons` it is a text input for an
 * icon name, with a two-letter preview.
 */
declare const IconInput: React$1.FC<IconInputProps>;

/** One slot of a fixed palette, such as the theme's categorical data colours. */
interface PaletteSlot {
    /** What `value` holds when this slot is picked. */
    value: number;
    /** The slot's colour, any CSS colour (e.g. `var(--color-data-3)`). */
    color: string;
    /** Its accessible name, e.g. "Colour 3". */
    label: string;
    /** Who holds it, e.g. "NewsArticles"; shown in a list, a tooltip in a row. */
    note?: string;
    /** Drawn faded: in use elsewhere, still pickable. */
    dimmed?: boolean;
}
interface PaletteSlotPickerProps {
    /** The palette's slots, in order. */
    slots: readonly PaletteSlot[];
    /** The picked slot's value. */
    value?: number;
    /** Called with the slot picked. */
    onChange?: (value: number) => void;
    /** `row`: swatches side by side, for a form. `list`: one line per slot with its note, for a popover. */
    layout?: 'row' | 'list';
    /** The group's accessible name, e.g. "Colour". */
    label?: string;
}
/**
 * Picks one slot of a fixed palette — no free colour. Each slot may say who holds it (`note`)
 * and may be drawn faded (`dimmed`) while staying pickable, so two things can share a slot on
 * purpose. A radio group: the arrow keys move between slots and pick, as radios do.
 */
declare const PaletteSlotPicker: React$1.FC<PaletteSlotPickerProps>;

interface FileDropProps {
    /** The file input's id, so a form label can point at it; one is made when omitted. */
    id?: string;
    /** What may be picked, as `<input accept>` takes it: `.csv,.json`, `text/*`. */
    accept?: string;
    /** More than one file at a time. */
    multiple?: boolean;
    /** The most bytes one file may have. */
    maxBytes?: number;
    /** The files that passed `accept` and `maxBytes`; a refused one never reaches it. */
    onFiles: (files: File[]) => void;
    disabled?: boolean;
    /** The area's text; "Drop files here, or click to pick" by default. */
    children?: React$1.ReactNode;
    className?: string;
}
/**
 * An upload drop area. Dropping files on it and clicking it to pick them do
 * the same thing; the area is a `<label>` around a visually hidden file input,
 * so the keyboard and a screen reader reach the input itself.
 *
 * It checks what the browser cannot: `accept` again on drop (a drop ignores
 * `<input accept>`), and `maxBytes`. A refused file is named under the area
 * with why, and only the files that pass reach `onFiles`. Reading or uploading
 * them is the caller's.
 */
declare const FileDrop: React$1.FC<FileDropProps>;

interface TagSuggestion {
    tag: string;
    /** How many things carry it, shown beside it. */
    count?: number;
}
interface TagsInputProps {
    /** The text input's id, so a form label can point at it; one is made when omitted. */
    id?: string;
    /** The tags, in the order given; the component never sorts them. */
    value: string[];
    /** The tags after an add or a remove. */
    onChange: (tags: string[]) => void;
    /** Tags already in use, offered under the field; one already in `value` is not offered. */
    suggestions?: TagSuggestion[];
    /** What a tag must match; a typed tag that does not is refused, with `patternHint` under the field. */
    pattern?: RegExp;
    /** Why a tag was refused; "Not a tag" by default. */
    patternHint?: string;
    /** The most tags; the input is disabled once it is reached. */
    max?: number;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
}
/**
 * A field of short tags: each a chip with a remove button, then a text input.
 * Enter or a comma adds what is typed, Backspace on an empty input removes the
 * last tag, and a suggestion adds itself. A tag already there is ignored; one
 * that does not match `pattern` is refused and said so under the field. What
 * a tag means and whether to save it is the caller's.
 */
declare const TagsInput: React$1.FC<TagsInputProps>;

/** How a condition compares a property with its value. */
type ConditionOp = 'eq' | 'ne' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'contains';
/** One comparison: a property, an op, and the value (a list for `in`). */
interface ConditionFilter {
    property: string;
    op: ConditionOp;
    value: unknown;
}
/** A filter, or a group: `all` holds when every condition in it holds, `any` when one does. */
type Condition = ConditionFilter | {
    all: Condition[];
} | {
    any: Condition[];
};
/** A property a condition may read, and the ops its values take. */
interface ConditionProperty {
    name: string;
    /** The ops it takes, in the order offered; the first is picked for a new condition. */
    ops: ConditionOp[];
    /** How its value is typed: a number is sent as one, a boolean is picked. Text when left out. */
    kind?: 'text' | 'number' | 'boolean';
}
interface ConditionBuilderProps {
    /** The condition; `null` is none. A lone filter shows inside an All group. */
    value: Condition | null;
    /** The condition after an edit; `null` once the last filter is removed. */
    onChange: (next: Condition | null) => void;
    /** What a condition may read; a filter on a property not here shows the name as given. */
    properties: ConditionProperty[];
    /** Names the outer group for assistive tech: `airport conditions`. */
    label: string;
    /** Why a filter does not fit, by its path: its index in each group from the outer one, as `1.2`. */
    errors?: Record<string, string>;
    /** Levels of groups, the outer one counted; Add a group is off at the last. */
    maxDepth?: number;
    /** Filters in all; both Add buttons are off once it is reached. */
    maxLeaves?: number;
    disabled?: boolean;
    className?: string;
}
/**
 * A condition on one type's properties, built as a tree: a group matches **All** (every condition in
 * it holds) or **Any** (one does), and holds filters and groups of its own, to `maxDepth` levels and
 * `maxLeaves` filters in all. Each filter is a property, an op its values take, and a value; `in`
 * takes a comma-separated list. A group whose last filter is removed goes with it, so no group is
 * ever empty; removing the last filter of the outer one leaves no condition (`null`).
 *
 * It knows nothing of models or databases: the caller names the properties and the ops each takes,
 * and passes back, by path, why a filter does not fit.
 */
declare function ConditionBuilder({ value, onChange, properties, label, errors, maxDepth, maxLeaves, disabled, className, }: ConditionBuilderProps): React$1.JSX.Element;

/**
 * The control scale: `sm` (26px) is the application field — a property
 * editor, a settings row, a form inside a 420px panel; `default` (32px) a
 * standalone form or dialog; `lg` (40px) a form page.
 *
 * Named `inputSize` because `size` is already an `<input>` attribute meaning
 * "how many characters wide", and shadowing it would silently drop that.
 */
type InputSize = "sm" | "default" | "lg";
declare const Input: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLInputElement> & React$1.InputHTMLAttributes<HTMLInputElement> & {
    inputSize?: InputSize;
}, "ref"> & React$1.RefAttributes<HTMLInputElement>>;

type PasswordInputProps = Omit<React$1.ComponentProps<"input">, "type"> & {
    /** Controls visibility in a controlled fashion. Omit for self-managed toggle. */
    visible?: boolean;
    onVisibleChange?: (visible: boolean) => void;
};
/**
 * Password input with a built-in show/hide toggle. Wraps {@link Input} and
 * overlays an eye / eye-off button that flips the field between `password`
 * and `text`. Visibility is self-managed unless `visible` is supplied.
 */
declare const PasswordInput: React$1.ForwardRefExoticComponent<Omit<PasswordInputProps, "ref"> & React$1.RefAttributes<HTMLInputElement>>;

declare const Textarea: React$1.ForwardRefExoticComponent<Omit<React$1.ClassAttributes<HTMLTextAreaElement> & React$1.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    /** Matches `Input`'s `inputSize`. `sm` tightens padding and the floor. */
    inputSize?: "default" | "sm";
}, "ref"> & React$1.RefAttributes<HTMLTextAreaElement>>;

declare const Select: React$1.FC<SelectPrimitive.SelectProps>;
declare const SelectGroup: React$1.ForwardRefExoticComponent<SelectPrimitive.SelectGroupProps & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectValue: React$1.ForwardRefExoticComponent<SelectPrimitive.SelectValueProps & React$1.RefAttributes<HTMLSpanElement>>;
declare const SelectTrigger: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectTriggerProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & {
    /** Matches `Input`'s `inputSize` — the control scale, `sm` 26 / `default` 32 / `lg` 40. */
    triggerSize?: "sm" | "default" | "lg";
} & React$1.RefAttributes<HTMLButtonElement>>;
declare const SelectScrollUpButton: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectScrollUpButtonProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectScrollDownButton: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectScrollDownButtonProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectContent: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectLabel: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectLabelProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectItem: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectItemProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const SelectSeparator: React$1.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

declare const Checkbox: React$1.ForwardRefExoticComponent<Omit<CheckboxPrimitive.CheckboxProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const Switch: React$1.ForwardRefExoticComponent<Omit<SwitchPrimitives.SwitchProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const RadioGroup: React$1.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const RadioGroupItem: React$1.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupItemProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

interface RadioCardGroupProps extends React$1.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {
    /** Fixed column count; omitted, the cards share the row in equal columns. */
    columns?: number;
}
/** A radio group drawn as a row of equal cards. Arrow keys move the choice. */
declare const RadioCardGroup: React$1.ForwardRefExoticComponent<RadioCardGroupProps & React$1.RefAttributes<HTMLDivElement>>;
interface RadioCardGroupItemProps extends Omit<React$1.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>, "children" | "title"> {
    /** The bold first line, next to the radio dot. */
    title: React$1.ReactNode;
    /** Muted text under the title; for a disabled card, the reason. */
    description?: React$1.ReactNode;
}
/** One card of a `RadioCardGroup`: a radio dot and title, then a description. */
declare const RadioCardGroupItem: React$1.ForwardRefExoticComponent<RadioCardGroupItemProps & React$1.RefAttributes<HTMLButtonElement>>;

declare const Slider: React$1.ForwardRefExoticComponent<Omit<SliderPrimitive.SliderProps & React$1.RefAttributes<HTMLSpanElement>, "ref"> & React$1.RefAttributes<HTMLSpanElement>>;

declare const Label: React$1.ForwardRefExoticComponent<Omit<LabelPrimitive.LabelProps & React$1.RefAttributes<HTMLLabelElement>, "ref"> & VariantProps<(props?: class_variance_authority_types.ClassProp | undefined) => string> & React$1.RefAttributes<HTMLLabelElement>>;

declare function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">): React$1.JSX.Element;
declare function FieldLegend({ className, variant, ...props }: React.ComponentProps<"legend"> & {
    variant?: "legend" | "label";
}): React$1.JSX.Element;
declare function FieldGroup({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare const fieldVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | "responsive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function Field({ className, orientation, ...props }: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>): React$1.JSX.Element;
declare function FieldContent({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>): React$1.JSX.Element;
declare function FieldTitle({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare function FieldDescription({ className, ...props }: React.ComponentProps<"p">): React$1.JSX.Element;
declare function FieldSeparator({ children, className, ...props }: React.ComponentProps<"div"> & {
    children?: React.ReactNode;
}): React$1.JSX.Element;
declare function FieldError({ className, children, errors, ...props }: React.ComponentProps<"div"> & {
    errors?: Array<{
        message?: string;
    } | undefined>;
}): React$1.JSX.Element | null;

/**
 * Where a parameter's value comes from.
 *
 * The three are not styles of the same thing — they decide *when* the value is
 * known. A literal is known now; an argument is known when a run is started; a
 * binding is known only once an earlier task has produced it.
 */
type ParamSource = "literal" | "argument" | "binding";
declare const PARAM_SOURCES: ParamSource[];
interface ParamRowProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "onChange"> {
    /** The parameter's name, as the contract spells it — `batch_size`, `map_over`. */
    name: string;
    /** Its type and obligation, from the contract — `str · required`, `int · optional`. */
    type?: React$1.ReactNode;
    /** Which of the three the current value is. */
    source: ParamSource;
    onSourceChange?: (source: ParamSource) => void;
    /** The value itself — a literal, `${args.model}`, `${steps.x.rows}`. */
    value: string;
    onValueChange?: (value: string) => void;
    /**
     * What the reader needs to know that the value does not say — what a binding
     * will resolve to, which alternatives an enum allows, why a default was left
     * alone. Rendered as the error when `invalid` is set.
     */
    note?: React$1.ReactNode;
    /** The value does not resolve, or the contract refuses it. Reddens the control and the note. */
    invalid?: boolean;
    /**
     * The parameter is not in play — a `when` on a task that always runs. Shown
     * rather than hidden, because a contract's full surface is the point of the
     * form.
     */
    disabled?: boolean;
    /** Replaces the value control entirely, for a parameter that needs its own editor. */
    children?: React$1.ReactNode;
}
/**
 * One parameter of a task, as a row: what it is called, where its value comes
 * from, what the value is, and what that means.
 *
 * The form these rows make **is** the catalogue contract — the fields, their
 * types and their obligations are read off the entry, never authored here. So a
 * row takes a descriptor rather than children, and a parameter the contract
 * does not declare has no way to appear.
 *
 * `source` and `value` are one control, joined, because they are one decision.
 * Split into two fields they read as two questions, and a reader can end up
 * with `literal` selected beside a value that is plainly a binding.
 *
 * Not a `Field`. That one lays out a label, a control and a description for a
 * form a person fills in from nothing; this lays out a *contract* — the label
 * column carries a type, and the description usually explains a value the
 * person did not type.
 */
declare const ParamRow: React$1.ForwardRefExoticComponent<ParamRowProps & React$1.RefAttributes<HTMLDivElement>>;

declare function InputGroup({ className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare const inputGroupAddonVariants: (props?: ({
    align?: "inline-end" | "inline-start" | "block-end" | "block-start" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function InputGroupAddon({ className, align, ...props }: React$1.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>): React$1.JSX.Element;
declare const inputGroupButtonVariants: (props?: ({
    size?: "xs" | "sm" | "icon-xs" | "icon-sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function InputGroupButton({ className, type, variant, size, ...props }: Omit<React$1.ComponentProps<typeof Button>, "size"> & VariantProps<typeof inputGroupButtonVariants>): React$1.JSX.Element;
declare function InputGroupText({ className, ...props }: React$1.ComponentProps<"span">): React$1.JSX.Element;
declare function InputGroupInput({ className, ...props }: React$1.ComponentProps<"input">): React$1.JSX.Element;
declare function InputGroupTextarea({ className, ...props }: React$1.ComponentProps<"textarea">): React$1.JSX.Element;

export { type BooleanControl, BooleanField, Checkbox, CheckboxGroupField, ColorField, type ColorPreset, ColorSwatches, type Condition, ConditionBuilder, type ConditionBuilderProps, type ConditionFilter, type ConditionOp, type ConditionProperty, CustomField, type CustomFieldProps, DateField, Field, type FieldBadge, type FieldConfig, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, type FieldOption, type FieldOrientation, FieldSeparator, FieldSet, type FieldSize, FieldTitle, type FieldType, FileDrop, type FileDropProps, FileField, Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, type GroupConfig, IconField, IconGlyph, IconInput, type IconInputProps, type IconOption, Input, InputField, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, InputGroupTextarea, type InputSize, type KeyValueEntry, KeyValueField, Label, type LabelPosition, NumberField, ObjectField, type ObjectFieldProps, PARAM_SOURCES, type PaletteSlot, PaletteSlotPicker, type PaletteSlotPickerProps, ParamRow, type ParamRowProps, type ParamSource, PasswordField, PasswordInput, type PasswordInputProps, RadioCardGroup, RadioCardGroupItem, type RadioCardGroupItemProps, type RadioCardGroupProps, RadioField, RadioGroup, RadioGroupItem, type RowConfig, Select, SelectContent, SelectField, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, SettingsPanel, type SettingsPanelProps, Slider, SliderNumber, Switch, type TagSuggestion, TagsInput, type TagsInputProps, Textarea, TextareaField, uniqueKeys, useFormField };
