'use strict';

var React2 = require('react');
var ui = require('@invana/ui');
var lucideReact = require('lucide-react');
var reactSlot = require('@radix-ui/react-slot');
var reactHookForm = require('react-hook-form');
var LabelPrimitive = require('@radix-ui/react-label');
var classVarianceAuthority = require('class-variance-authority');
var jsxRuntime = require('react/jsx-runtime');
var SwitchPrimitives = require('@radix-ui/react-switch');
var CheckboxPrimitive = require('@radix-ui/react-checkbox');
var RadioGroupPrimitive = require('@radix-ui/react-radio-group');
var SelectPrimitive = require('@radix-ui/react-select');
var SliderPrimitive = require('@radix-ui/react-slider');

function _interopNamespace(e) {
  if (e && e.__esModule) return e;
  var n = Object.create(null);
  if (e) {
    Object.keys(e).forEach(function (k) {
      if (k !== 'default') {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function () { return e[k]; }
        });
      }
    });
  }
  n.default = e;
  return Object.freeze(n);
}

var React2__namespace = /*#__PURE__*/_interopNamespace(React2);
var LabelPrimitive__namespace = /*#__PURE__*/_interopNamespace(LabelPrimitive);
var SwitchPrimitives__namespace = /*#__PURE__*/_interopNamespace(SwitchPrimitives);
var CheckboxPrimitive__namespace = /*#__PURE__*/_interopNamespace(CheckboxPrimitive);
var RadioGroupPrimitive__namespace = /*#__PURE__*/_interopNamespace(RadioGroupPrimitive);
var SelectPrimitive__namespace = /*#__PURE__*/_interopNamespace(SelectPrimitive);
var SliderPrimitive__namespace = /*#__PURE__*/_interopNamespace(SliderPrimitive);

// src/form-field.tsx
var labelVariants = classVarianceAuthority.cva(
  "text-sm font-normal leading-none text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
var Label = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  LabelPrimitive__namespace.Root,
  {
    ref,
    className: ui.cn(labelVariants(), className),
    ...props
  }
));
Label.displayName = LabelPrimitive__namespace.Root.displayName;
var Form = reactHookForm.FormProvider;
var FormFieldContext = React2__namespace.createContext(
  {}
);
var FieldController = ({
  ...props
}) => {
  return /* @__PURE__ */ jsxRuntime.jsx(FormFieldContext.Provider, { value: { name: props.name }, children: /* @__PURE__ */ jsxRuntime.jsx(reactHookForm.Controller, { ...props }) });
};
var useFormField = () => {
  const fieldContext = React2__namespace.useContext(FormFieldContext);
  const itemContext = React2__namespace.useContext(FormItemContext);
  const { getFieldState, formState } = reactHookForm.useFormContext();
  const fieldState = getFieldState(fieldContext.name, formState);
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FieldController>");
  }
  const { id } = itemContext;
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState
  };
};
var FormItemContext = React2__namespace.createContext(
  {}
);
var FormItem = React2__namespace.forwardRef(({ className, ...props }, ref) => {
  const id = React2__namespace.useId();
  return /* @__PURE__ */ jsxRuntime.jsx(FormItemContext.Provider, { value: { id }, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: ui.cn("space-y-2", className), ...props }) });
});
FormItem.displayName = "FormItem";
var FormLabel = React2__namespace.forwardRef(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField();
  return /* @__PURE__ */ jsxRuntime.jsx(
    Label,
    {
      ref,
      className: ui.cn(className, error && "text-destructive"),
      htmlFor: formItemId,
      ...props
    }
  );
});
FormLabel.displayName = "FormLabel";
var FormControl = React2__namespace.forwardRef(({ ...props }, ref) => {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
  return /* @__PURE__ */ jsxRuntime.jsx(
    reactSlot.Slot,
    {
      ref,
      id: formItemId,
      "aria-describedby": !error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`,
      "aria-invalid": !!error,
      ...props
    }
  );
});
FormControl.displayName = "FormControl";
var FormDescription = React2__namespace.forwardRef(({ className, ...props }, ref) => {
  const { formDescriptionId } = useFormField();
  return /* @__PURE__ */ jsxRuntime.jsx(
    "p",
    {
      ref,
      id: formDescriptionId,
      className: ui.cn("text-[0.8rem] text-muted-foreground/80", className),
      ...props
    }
  );
});
FormDescription.displayName = "FormDescription";
var FormMessage = React2__namespace.forwardRef(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message) : children;
  if (!body) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    "p",
    {
      ref,
      id: formMessageId,
      className: ui.cn("text-[0.8rem] font-medium text-destructive", className),
      ...props,
      children: body
    }
  );
});
FormMessage.displayName = "FormMessage";
var Input = React2__namespace.forwardRef(
  ({ className, type, inputSize = "default", ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        type,
        className: ui.cn(
          "py-0",
          inputSize === "sm" ? "h-control-sm px-2" : inputSize === "lg" ? "h-control-lg px-3" : "h-control-md px-2.5",
          "flex w-full rounded-control border border-input bg-card text-base ring-offset-background file:border-0 file:bg-transparent file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";
var Textarea = React2__namespace.forwardRef(({ className, inputSize = "default", ...props }, ref) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "textarea",
    {
      className: ui.cn(
        inputSize === "sm" ? "min-h-[52px] px-2 py-1" : "min-h-[80px] px-3 py-2",
        "flex w-full rounded-control border border-input bg-background text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ref,
      ...props
    }
  );
});
Textarea.displayName = "Textarea";
var InputGroupControl = React2__namespace.createContext({});
function InputGroup({
  className,
  id,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}) {
  const wiring = React2__namespace.useMemo(
    () => ({ id, "aria-describedby": describedBy, "aria-invalid": invalid }),
    [id, describedBy, invalid]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(InputGroupControl.Provider, { value: wiring, children: /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-slot": "input-group",
      role: "group",
      className: ui.cn(
        "group/input-group border-input dark:bg-input/30 shadow-xs relative flex w-full items-center rounded-control border outline-none transition-[color,box-shadow]",
        "h-control-md has-[>textarea]:h-auto",
        // Variants based on alignment.
        "has-[>[data-align=inline-start]]:[&>input]:pl-2",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",
        // Focus state.
        "has-[[data-slot=input-group-control]:focus-visible]:ring-ring has-[[data-slot=input-group-control]:focus-visible]:ring-1",
        // Error state.
        "has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[[data-slot][aria-invalid=true]]:border-destructive dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40",
        className
      ),
      ...props
    }
  ) });
}
var inputGroupAddonVariants = classVarianceAuthority.cva(
  "text-muted-foreground flex h-auto cursor-text select-none items-center justify-center gap-2 py-1.5 font-medium group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-control [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
        "inline-end": "order-last pr-3 has-[>button]:mr-[-0.4rem] has-[>kbd]:mr-[-0.35rem]",
        "block-start": "[.border-b]:pb-3 order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5",
        "block-end": "[.border-t]:pt-3 order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5"
      }
    },
    defaultVariants: {
      align: "inline-start"
    }
  }
);
function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role: "group",
      "data-slot": "input-group-addon",
      "data-align": align,
      className: ui.cn(inputGroupAddonVariants({ align }), className),
      onClick: (e) => {
        if (e.target.closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      },
      ...props
    }
  );
}
var inputGroupButtonVariants = classVarianceAuthority.cva(
  "flex items-center gap-2 shadow-none",
  {
    variants: {
      size: {
        xs: "h-control-xs gap-1 rounded-control px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "h-control-sm gap-1.5 rounded-control px-2.5 has-[>svg]:px-2.5",
        "icon-xs": "size-control-xs rounded-control p-0 has-[>svg]:p-0",
        "icon-sm": "size-control-sm p-0 has-[>svg]:p-0"
      }
    },
    defaultVariants: {
      size: "xs"
    }
  }
);
function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.Button,
    {
      type,
      "data-size": size,
      variant,
      className: ui.cn(inputGroupButtonVariants({ size }), className),
      ...props
    }
  );
}
function InputGroupText({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: ui.cn(
        "text-muted-foreground flex items-center gap-2 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
        className
      ),
      ...props
    }
  );
}
function InputGroupInput({
  className,
  ...props
}) {
  const wiring = React2__namespace.useContext(InputGroupControl);
  return /* @__PURE__ */ jsxRuntime.jsx(
    Input,
    {
      ...wiring,
      "data-slot": "input-group-control",
      className: ui.cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent",
        className
      ),
      ...props
    }
  );
}
function InputGroupTextarea({
  className,
  ...props
}) {
  const wiring = React2__namespace.useContext(InputGroupControl);
  return /* @__PURE__ */ jsxRuntime.jsx(
    Textarea,
    {
      ...wiring,
      "data-slot": "input-group-control",
      className: ui.cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent",
        className
      ),
      ...props
    }
  );
}
var PasswordInput = React2__namespace.forwardRef(
  ({ className, visible, onVisibleChange, disabled, ...props }, ref) => {
    const [internalVisible, setInternalVisible] = React2__namespace.useState(false);
    const isControlled = visible !== void 0;
    const show = isControlled ? visible : internalVisible;
    const toggle = () => {
      const next = !show;
      if (!isControlled) setInternalVisible(next);
      onVisibleChange?.(next);
    };
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        Input,
        {
          type: show ? "text" : "password",
          className: ui.cn("pr-10", className),
          disabled,
          ref,
          ...props
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "button",
        {
          type: "button",
          onClick: toggle,
          disabled,
          tabIndex: -1,
          "aria-label": show ? "Hide password" : "Show password",
          "aria-pressed": show,
          className: "absolute inset-y-0 right-0 flex items-center justify-center px-3 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          children: show ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.EyeOff, { className: "size-4", "aria-hidden": "true" }) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Eye, { className: "size-4", "aria-hidden": "true" })
        }
      )
    ] });
  }
);
PasswordInput.displayName = "PasswordInput";
var Switch = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SwitchPrimitives__namespace.Root,
  {
    className: ui.cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-border shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=unchecked]:bg-input",
      className
    ),
    ...props,
    ref,
    children: /* @__PURE__ */ jsxRuntime.jsx(
      SwitchPrimitives__namespace.Thumb,
      {
        className: ui.cn(
          "pointer-events-none block h-5 w-5 rounded-full shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 data-[state=checked]:bg-primary-foreground data-[state=unchecked]:bg-foreground"
        )
      }
    )
  }
));
Switch.displayName = SwitchPrimitives__namespace.Root.displayName;
var Checkbox = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  CheckboxPrimitive__namespace.Root,
  {
    ref,
    className: ui.cn(
      "peer h-4 w-4 shrink-0 rounded-control border border-primary shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(
      CheckboxPrimitive__namespace.Indicator,
      {
        className: ui.cn("flex items-center justify-center text-current"),
        children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-4 w-4" })
      }
    )
  }
));
Checkbox.displayName = CheckboxPrimitive__namespace.Root.displayName;
var RadioGroup = React2__namespace.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    RadioGroupPrimitive__namespace.Root,
    {
      className: ui.cn("grid gap-2", className),
      ...props,
      ref
    }
  );
});
RadioGroup.displayName = RadioGroupPrimitive__namespace.Root.displayName;
var RadioGroupItem = React2__namespace.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    RadioGroupPrimitive__namespace.Item,
    {
      ref,
      className: ui.cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntime.jsx(RadioGroupPrimitive__namespace.Indicator, { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Circle, { className: "h-2.5 w-2.5 fill-current text-current" }) })
    }
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive__namespace.Item.displayName;
var Select = SelectPrimitive__namespace.Root;
var SelectGroup = SelectPrimitive__namespace.Group;
var SelectValue = SelectPrimitive__namespace.Value;
function SelectPortal(props) {
  const container = ui.usePortalContainer();
  return /* @__PURE__ */ jsxRuntime.jsx(SelectPrimitive__namespace.Portal, { container: container ?? void 0, ...props });
}
var SelectTrigger = React2__namespace.forwardRef(({ className, children, triggerSize = "default", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
  SelectPrimitive__namespace.Trigger,
  {
    ref,
    className: ui.cn(
      "py-0",
      triggerSize === "sm" ? "h-control-sm px-2" : triggerSize === "lg" ? "h-control-lg px-3" : "h-control-md px-2.5",
      "flex w-full items-center justify-between whitespace-nowrap rounded-control border border-input bg-transparent  shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsxRuntime.jsx(SelectPrimitive__namespace.Icon, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronDown, { className: "h-4 w-4 opacity-50" }) })
    ]
  }
));
SelectTrigger.displayName = SelectPrimitive__namespace.Trigger.displayName;
var SelectScrollUpButton = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SelectPrimitive__namespace.ScrollUpButton,
  {
    ref,
    className: ui.cn(
      "flex cursor-default items-center justify-center py-1",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = SelectPrimitive__namespace.ScrollUpButton.displayName;
var SelectScrollDownButton = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SelectPrimitive__namespace.ScrollDownButton,
  {
    ref,
    className: ui.cn(
      "flex cursor-default items-center justify-center py-1",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = SelectPrimitive__namespace.ScrollDownButton.displayName;
var SelectContent = React2__namespace.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(SelectPortal, { children: /* @__PURE__ */ jsxRuntime.jsxs(
  SelectPrimitive__namespace.Content,
  {
    ref,
    className: ui.cn(
      "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-surface border bg-popover text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntime.jsx(SelectScrollUpButton, {}),
      /* @__PURE__ */ jsxRuntime.jsx(
        SelectPrimitive__namespace.Viewport,
        {
          className: ui.cn(
            "p-1",
            position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = SelectPrimitive__namespace.Content.displayName;
var SelectLabel = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SelectPrimitive__namespace.Label,
  {
    ref,
    className: ui.cn("px-2 py-1.5 font-semibold", className),
    ...props
  }
));
SelectLabel.displayName = SelectPrimitive__namespace.Label.displayName;
var SelectItem = React2__namespace.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
  SelectPrimitive__namespace.Item,
  {
    ref,
    className: ui.cn(
      "relative flex w-full cursor-default select-none items-center rounded-control py-1.5 pl-2 pr-8 outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsxRuntime.jsx(SelectPrimitive__namespace.ItemIndicator, { children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxRuntime.jsx(SelectPrimitive__namespace.ItemText, { children })
    ]
  }
));
SelectItem.displayName = SelectPrimitive__namespace.Item.displayName;
var SelectSeparator = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  SelectPrimitive__namespace.Separator,
  {
    ref,
    className: ui.cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
SelectSeparator.displayName = SelectPrimitive__namespace.Separator.displayName;
var DEFAULT_PRESETS = [
  { label: "Black", value: "rgb(0, 0, 0)", darkValue: "rgb(255, 255, 255)" },
  { label: "Red", value: "rgb(239, 68, 68)" },
  { label: "Blue", value: "rgb(59, 130, 246)" }
];
var ColorSwatches = ({
  value,
  onChange,
  presetColors = DEFAULT_PRESETS,
  defaultValue = "rgb(0, 0, 0)"
}) => {
  const [customColor, setCustomColor] = React2__namespace.useState(value || defaultValue);
  const [isCustom, setIsCustom] = React2__namespace.useState(false);
  const [seen, setSeen] = React2__namespace.useState({
    presetColors
  });
  if (value && (value !== seen.value || presetColors !== seen.presetColors)) {
    setSeen({ value, presetColors });
    const isPreset = presetColors.some((c) => c.value === value);
    setIsCustom(!isPreset);
    if (!isPreset) setCustomColor(value);
  }
  const select = (newColor, custom = false) => {
    setIsCustom(custom);
    if (custom) setCustomColor(newColor);
    onChange?.(newColor);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex gap-2", children: [
    presetColors.map((color) => /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        onClick: () => select(color.value),
        className: ui.cn(
          "group relative h-8 w-8 overflow-hidden rounded-control border",
          "ring-offset-background transition-all hover:scale-105",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          !isCustom && value === color.value && "ring-2 ring-ring ring-offset-2"
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "h-full w-full", style: { backgroundColor: color.value } }),
          !isCustom && value === color.value && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/30", children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-4 w-4 text-white" }) }),
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "sr-only", children: [
            "Select ",
            color.label
          ] })
        ]
      },
      color.label
    )),
    /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: ui.cn(
          "group relative h-8 w-8 overflow-hidden rounded-control border",
          "ring-offset-background transition-all hover:scale-105",
          isCustom && "ring-2 ring-ring ring-offset-2"
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "input",
            {
              type: "color",
              value: customColor,
              onChange: (e) => select(e.target.value, true),
              className: "absolute inset-0 cursor-pointer opacity-0"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "h-full w-full", style: { backgroundColor: customColor } }),
          isCustom && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/30", children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "h-4 w-4 text-white" }) }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children: "Custom color" })
        ]
      }
    )
  ] });
};
function bytes(n) {
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let v = n;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i += 1;
  }
  return `${i === 0 ? v : v.toFixed(1)} ${units[i]}`;
}
function matches(file, entry) {
  const want = entry.trim().toLowerCase();
  if (!want) return false;
  if (want.startsWith(".")) return file.name.toLowerCase().endsWith(want);
  if (want.endsWith("/*")) return file.type.toLowerCase().startsWith(want.slice(0, -1));
  return file.type.toLowerCase() === want;
}
var FileDrop = ({
  id: given,
  accept,
  multiple = false,
  maxBytes,
  onFiles,
  disabled = false,
  children,
  className
}) => {
  const generated = React2__namespace.useId();
  const id = given ?? generated;
  const [over, setOver] = React2__namespace.useState(false);
  const [refused, setRefused] = React2__namespace.useState([]);
  const take = (list) => {
    if (!list) return;
    const files = Array.from(list).slice(0, multiple ? void 0 : 1);
    const entries = accept ? accept.split(",") : [];
    const ok = [];
    const why = [];
    for (const file of files) {
      if (entries.length && !entries.some((e) => matches(file, e))) {
        why.push(`${file.name}: not ${accept}`);
      } else if (maxBytes != null && file.size > maxBytes) {
        why.push(`${file.name}: ${bytes(file.size)}, more than ${bytes(maxBytes)}`);
      } else {
        ok.push(file);
      }
    }
    setRefused(why);
    if (ok.length) onFiles(ok);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("flex flex-col gap-1.5", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "label",
      {
        htmlFor: id,
        "data-over": over || void 0,
        onDragOver: (e) => {
          if (disabled) return;
          e.preventDefault();
          setOver(true);
        },
        onDragLeave: () => setOver(false),
        onDrop: (e) => {
          e.preventDefault();
          setOver(false);
          if (!disabled) take(e.dataTransfer.files);
        },
        className: ui.cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-input p-6 text-center text-muted-foreground transition-colors",
          "hover:border-primary/60 hover:bg-primary/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
          "data-[over]:border-primary data-[over]:bg-primary/10",
          disabled && "pointer-events-none opacity-50"
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Upload, { "aria-hidden": true, className: "size-5" }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { children: children ?? "Drop files here, or click to pick" }),
          accept || maxBytes != null ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm", children: [accept, maxBytes != null ? `up to ${bytes(maxBytes)}` : null].filter(Boolean).join(" \xB7 ") }) : null,
          /* @__PURE__ */ jsxRuntime.jsx(
            "input",
            {
              id,
              type: "file",
              className: "sr-only",
              accept,
              multiple,
              disabled,
              onChange: (e) => {
                take(e.target.files);
                e.target.value = "";
              }
            }
          )
        ]
      }
    ),
    refused.length ? /* @__PURE__ */ jsxRuntime.jsx("ul", { role: "alert", className: "flex flex-col gap-0.5 text-sm text-destructive", children: refused.map((r) => /* @__PURE__ */ jsxRuntime.jsx("li", { children: r }, r)) }) : null
  ] });
};
var Slider = React2__namespace.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
  SliderPrimitive__namespace.Root,
  {
    ref,
    className: ui.cn(
      "relative flex w-full touch-none select-none items-center",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsxRuntime.jsx(SliderPrimitive__namespace.Track, { className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary", children: /* @__PURE__ */ jsxRuntime.jsx(SliderPrimitive__namespace.Range, { className: "absolute h-full bg-primary" }) }),
      /* @__PURE__ */ jsxRuntime.jsx(SliderPrimitive__namespace.Thumb, { className: "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" })
    ]
  }
));
Slider.displayName = SliderPrimitive__namespace.Root.displayName;
var SliderNumber = ({
  value = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  className
}) => {
  const [local, setLocal] = React2__namespace.useState(value);
  const [seen, setSeen] = React2__namespace.useState(value);
  if (value !== seen) {
    setSeen(value);
    setLocal(value);
  }
  const set = (n) => {
    setLocal(n);
    onChange?.(n);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("flex items-center gap-2", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      Slider,
      {
        value: [local],
        onValueChange: ([n]) => set(n),
        min,
        max,
        step,
        disabled,
        className: "flex-1"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      Input,
      {
        type: "number",
        value: local,
        onChange: (e) => set(Number(e.target.value)),
        className: "h-8 w-16",
        min,
        max,
        step,
        disabled
      }
    )
  ] });
};
function IconGlyph({ path, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: ui.cn("size-4.5 shrink-0", className),
      children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: path })
    }
  );
}
var words = (text) => text.trim().toLowerCase().replaceAll("-", " ");
var IconInput = ({
  value,
  onChange,
  icons,
  fallback,
  clearLabel,
  label = "Icon",
  searchPlaceholder = "Find an icon",
  open,
  onOpenChange,
  defaultOpen,
  className
}) => {
  const [query, setQuery] = React2__namespace.useState("");
  const [openState, setOpenState] = React2__namespace.useState(defaultOpen ?? false);
  const isOpen = open ?? openState;
  const setOpen = (next) => {
    if (open === void 0) setOpenState(next);
    onOpenChange?.(next);
    if (!next) setQuery("");
  };
  if (!icons) {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex size-control-md shrink-0 items-center justify-center rounded-control border bg-muted", children: value ? value.slice(0, 2) : "\u2013" }),
      /* @__PURE__ */ jsxRuntime.jsx(
        Input,
        {
          type: "text",
          value: value ?? "",
          onChange: (e) => onChange?.(e.target.value),
          placeholder: "icon name",
          "aria-label": label,
          className: "h-control-md"
        }
      )
    ] });
  }
  const picked = icons.find((i) => i.name === value);
  const shown2 = picked ?? fallback;
  const found = icons.filter((i) => words(i.name).includes(words(query)));
  const pick = (next) => {
    onChange?.(next);
    setOpen(false);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(ui.Popover, { open: isOpen, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntime.jsx(ui.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        "aria-label": `${label}: ${picked?.name ?? "none"}. Change it`,
        title: "Change the icon",
        className: ui.cn(
          "inline-flex h-control-md items-center gap-1 rounded-control border border-input bg-background px-2",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        ),
        children: [
          shown2 ? /* @__PURE__ */ jsxRuntime.jsx(IconGlyph, { path: shown2.path }) : null,
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronDown, { "aria-hidden": "true", className: "size-3 shrink-0 opacity-70" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsxs(ui.PopoverContent, { align: "start", className: "flex w-80 flex-col gap-2.5 p-3", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2 rounded-control border border-input bg-card px-2.5", children: [
        /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Search, { "aria-hidden": "true", className: "size-3.5 shrink-0 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntime.jsx(
          Input,
          {
            value: query,
            onChange: (e) => setQuery(e.target.value),
            placeholder: searchPlaceholder,
            "aria-label": searchPlaceholder,
            className: "h-control-md border-0 px-0 shadow-none focus-visible:ring-0"
          }
        )
      ] }),
      found.length ? /* @__PURE__ */ jsxRuntime.jsx("div", { role: "listbox", "aria-label": label, className: "grid grid-cols-7 gap-1", children: found.map((icon) => {
        const on = icon.name === value;
        return /* @__PURE__ */ jsxRuntime.jsx(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": on,
            "aria-label": icon.name,
            title: icon.name,
            onClick: () => pick(icon.name),
            className: ui.cn(
              "flex size-9 items-center justify-center rounded-control border",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              on ? "border-primary bg-accent text-foreground" : "border-border hover:bg-accent/60"
            ),
            children: /* @__PURE__ */ jsxRuntime.jsx(IconGlyph, { path: icon.path })
          },
          icon.name
        );
      }) }) : /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        "No icon matches \u201C",
        query.trim(),
        "\u201D."
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2 border-t border-border pt-2", children: [
        clearLabel ? /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { variant: "ghost", size: "xs", disabled: value === void 0, onClick: () => pick(void 0), children: clearLabel }) : null,
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex-1" }),
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          query.trim() ? `${found.length} of ${icons.length}` : icons.length,
          " icons"
        ] })
      ] })
    ] })
  ] });
};
var SIZE = {
  // The densest tier — a field inside a chip, a table cell or a narrow inspector. Controls are
  // the scale's `xs` (22px); the text stays at the 13px floor.
  xs: {
    input: "h-control-xs py-0",
    select: "h-control-xs py-0",
    textarea: "",
    label: "text-base",
    fieldLabel: "font-normal text-muted-foreground",
    desc: "text-xs",
    gap: "gap-x-3 gap-y-2",
    section: "space-y-2",
    outer: "space-y-3",
    stack: "space-y-1",
    sideGap: "gap-x-2",
    trigger: "py-1 text-base",
    switch: "scale-90 origin-right",
    check: "h-4 w-4",
    radio: "h-4 w-4"
  },
  // The dense tier — an ask in a conversation, an inspector. Controls are the scale's `sm` (26px).
  sm: {
    input: "h-control-sm py-0",
    select: "h-control-sm py-0",
    textarea: "",
    label: "text-base",
    fieldLabel: "font-normal text-muted-foreground",
    desc: "text-xs",
    gap: "gap-x-3 gap-y-2.5",
    section: "space-y-3",
    outer: "space-y-4",
    stack: "space-y-1.5",
    sideGap: "gap-x-2",
    trigger: "py-1.5 text-base",
    switch: "scale-90 origin-right",
    check: "h-4 w-4",
    radio: "h-4 w-4"
  },
  md: {
    input: "h-control-md",
    select: "h-control-md",
    textarea: "",
    label: "text-base",
    fieldLabel: "",
    desc: "text-xs",
    gap: "gap-x-3 gap-y-2",
    section: "space-y-3",
    outer: "space-y-4",
    stack: "space-y-1.5",
    sideGap: "gap-x-2",
    trigger: "py-1.5 text-base",
    switch: "scale-90 origin-right",
    check: "h-4 w-4",
    radio: "h-4 w-4"
  },
  lg: {
    input: "h-control-lg px-3",
    select: "h-control-lg px-3",
    textarea: "",
    label: "text-base",
    fieldLabel: "",
    desc: "text-xs",
    gap: "gap-4",
    section: "space-y-4",
    outer: "space-y-6",
    stack: "space-y-1.5",
    sideGap: "gap-2",
    trigger: "py-1.5 text-base",
    switch: "",
    check: "h-4 w-4",
    radio: "h-4 w-4"
  }
};
function itemClasses(labelPosition, size, className) {
  return ui.cn(
    // `space-y-0` undoes FormItem's own stacking, whose margin would push the
    // control below its label in a row.
    labelPosition === "side" && ui.cn("grid grid-cols-3 items-center space-y-0", SIZE[size].sideGap),
    labelPosition === "top" && SIZE[size].stack,
    className
  );
}
function inputWrapper(labelPosition, size) {
  return ui.cn(labelPosition === "side" && "col-span-2", SIZE[size].stack);
}
function StatusPill({ badge }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.Badge,
    {
      variant: badge.variant ?? "secondary",
      className: "px-1.5 py-0 text-base font-medium",
      children: badge.label
    }
  );
}
function FieldLabel({
  label,
  badge,
  size,
  disabled,
  className
}) {
  if (!label && !badge) return null;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    FormLabel,
    {
      className: ui.cn(SIZE[size].label, SIZE[size].fieldLabel, badge && "inline-flex items-center gap-2", disabled && "opacity-70", className),
      children: [
        label,
        badge && /* @__PURE__ */ jsxRuntime.jsx(StatusPill, { badge })
      ]
    }
  );
}
var AffixedInput = React2__namespace.forwardRef(({ unit, aside, className, ...props }, ref) => {
  if (!unit && !aside) return /* @__PURE__ */ jsxRuntime.jsx(Input, { ref, className, ...props });
  return /* @__PURE__ */ jsxRuntime.jsxs(InputGroup, { className: ui.cn("bg-background dark:bg-background", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(InputGroupInput, { ref, className: "h-full", ...props }),
    /* @__PURE__ */ jsxRuntime.jsxs(InputGroupAddon, { align: "inline-end", className: "font-mono font-normal", children: [
      unit && /* @__PURE__ */ jsxRuntime.jsx("span", { children: unit }),
      aside && /* @__PURE__ */ jsxRuntime.jsx("span", { children: aside })
    ] })
  ] });
});
AffixedInput.displayName = "AffixedInput";
var InputField = ({
  label,
  description,
  placeholder,
  value,
  onChange,
  options,
  autoFocus,
  autoComplete,
  unit,
  aside,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => {
  const listId = React2__namespace.useId();
  const suggest = options && options.length > 0;
  return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
      /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
        AffixedInput,
        {
          className: SIZE[size].input,
          unit,
          aside,
          placeholder,
          disabled,
          autoFocus,
          autoComplete: autoComplete ?? (suggest ? "off" : void 0),
          list: suggest ? listId : void 0,
          value: value ?? "",
          onChange: (e) => onChange?.(e.target.value)
        }
      ) }),
      suggest && /* @__PURE__ */ jsxRuntime.jsx("datalist", { id: listId, children: options.map((o) => /* @__PURE__ */ jsxRuntime.jsx("option", { value: o.value, disabled: o.disabled, children: o.label !== o.value ? o.label : void 0 }, o.value)) }),
      description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
      /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
    ] })
  ] });
};
var PasswordField = ({
  label,
  description,
  placeholder,
  value,
  onChange,
  autoFocus,
  autoComplete,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
      PasswordInput,
      {
        className: SIZE[size].input,
        placeholder,
        disabled,
        autoFocus,
        autoComplete,
        value: value ?? "",
        onChange: (e) => onChange?.(e.target.value)
      }
    ) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var TextareaField = ({
  label,
  description,
  placeholder,
  value,
  onChange,
  rows,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
      Textarea,
      {
        className: SIZE[size].textarea || void 0,
        rows,
        placeholder,
        disabled,
        value: value ?? "",
        onChange: (e) => onChange?.(e.target.value)
      }
    ) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var SelectOptionBody = ({ option, withDescription }) => {
  const Icon2 = option.icon;
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex flex-col gap-0.5", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-2", children: [
      Icon2 && /* @__PURE__ */ jsxRuntime.jsx(Icon2, { className: "size-4 shrink-0" }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { children: option.label }),
      option.badge != null && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "ml-auto pl-2", children: option.badge })
    ] }),
    withDescription && option.description && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-muted-foreground", children: option.description })
  ] });
};
var SelectField = ({
  label,
  description,
  options = [],
  value,
  onChange,
  placeholder = "Select type",
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => {
  const chosen = options.find((o) => o.value === value);
  return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
      /* @__PURE__ */ jsxRuntime.jsxs(Select, { value: value ?? "", onValueChange: onChange, disabled, children: [
        /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(SelectTrigger, { className: SIZE[size].select, children: /* @__PURE__ */ jsxRuntime.jsx(SelectValue, { placeholder, children: chosen ? /* @__PURE__ */ jsxRuntime.jsx(SelectOptionBody, { option: chosen, withDescription: false }) : void 0 }) }) }),
        /* @__PURE__ */ jsxRuntime.jsx(SelectContent, { children: options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: o.value, disabled: o.disabled, children: /* @__PURE__ */ jsxRuntime.jsx(SelectOptionBody, { option: o, withDescription: true }) }, o.value)) })
      ] }),
      description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
      /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
    ] })
  ] });
};
var BooleanField = ({
  label,
  description,
  value,
  onChange,
  labelPosition = "side",
  size = "md",
  control = "switch",
  labelClassName,
  badge,
  className,
  boxed = false,
  disabled
}) => {
  const boxClass = boxed ? "rounded-md border p-2" : "";
  if (control === "checkbox") {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      FormItem,
      {
        className: ui.cn(
          "flex gap-2 space-y-0",
          description ? "items-start" : "items-center",
          className
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
            Checkbox,
            {
              className: SIZE[size].check,
              checked: !!value,
              disabled,
              onCheckedChange: onChange
            }
          ) }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              FieldLabel,
              {
                label,
                badge,
                size,
                disabled,
                className: ui.cn(
                  "!mt-0 cursor-pointer font-normal leading-none",
                  labelClassName
                )
              }
            ),
            description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description })
          ] })
        ]
      }
    );
  }
  if (labelPosition === "side") {
    return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: ui.cn("flex items-center justify-between", boxClass), children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
        description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
        Switch,
        {
          className: SIZE[size].switch || void 0,
          checked: !!value,
          disabled,
          onCheckedChange: onChange
        }
      ) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: SIZE[size].stack, children: [
    /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: ui.cn("flex items-center", boxClass), children: /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
      Switch,
      {
        className: SIZE[size].switch || void 0,
        checked: !!value,
        disabled,
        onCheckedChange: onChange
      }
    ) }) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description })
  ] });
};
var RadioField = ({
  label,
  description,
  options = [],
  value,
  onChange,
  labelPosition = "side",
  size = "md",
  orientation = "vertical",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
      RadioGroup,
      {
        value: value ?? "",
        onValueChange: onChange,
        disabled,
        className: orientation === "horizontal" ? "flex flex-row items-center gap-x-4" : ui.cn("flex flex-col", SIZE[size].stack),
        children: options.map((o) => {
          const off = disabled || o.disabled;
          return /* @__PURE__ */ jsxRuntime.jsxs(
            "label",
            {
              className: ui.cn(
                "flex gap-2",
                o.description ? "items-start" : "items-center",
                off ? "cursor-not-allowed" : "cursor-pointer"
              ),
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  RadioGroupItem,
                  {
                    value: o.value,
                    disabled: o.disabled,
                    className: ui.cn("shrink-0", SIZE[size].radio)
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsxs("span", { className: ui.cn("flex flex-col gap-1", off && "opacity-50"), children: [
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn(o.description ? "leading-4" : "leading-none", SIZE[size].label), children: o.label }),
                  o.description && /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("text-muted-foreground", SIZE[size].desc), children: o.description })
                ] })
              ]
            },
            o.value
          );
        })
      }
    ) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var CheckboxGroupField = ({
  label,
  description,
  options = [],
  value,
  onChange,
  labelPosition = "side",
  size = "md",
  orientation = "vertical",
  labelClassName,
  badge,
  className,
  disabled
}) => {
  const selected = Array.isArray(value) ? value : [];
  const toggle = (v, checked) => onChange?.(checked ? [...selected, v] : selected.filter((x) => x !== v));
  return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "div",
        {
          className: orientation === "horizontal" ? "flex flex-row items-center gap-x-4" : ui.cn("flex flex-col", SIZE[size].stack),
          children: options.map((o) => /* @__PURE__ */ jsxRuntime.jsxs(
            "label",
            {
              className: "flex cursor-pointer items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  Checkbox,
                  {
                    className: ui.cn("shrink-0", SIZE[size].check),
                    checked: selected.includes(o.value),
                    disabled: disabled || o.disabled,
                    onCheckedChange: (c) => toggle(o.value, c === true)
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("leading-none", SIZE[size].label), children: o.label })
              ]
            },
            o.value
          ))
        }
      ),
      description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
      /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
    ] })
  ] });
};
var ColorField = ({
  label,
  description,
  value,
  onChange,
  presetColors,
  defaultValue,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
      ColorSwatches,
      {
        value,
        onChange,
        presetColors,
        defaultValue
      }
    ) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var NumberField = ({
  label,
  description,
  value,
  onChange,
  min,
  max,
  step,
  unit,
  aside,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: min != null && max != null ? /* @__PURE__ */ jsxRuntime.jsx(
      SliderNumber,
      {
        value: typeof value === "number" ? value : 0,
        onChange,
        min,
        max,
        step,
        disabled
      }
    ) : /* @__PURE__ */ jsxRuntime.jsx(
      AffixedInput,
      {
        type: "number",
        className: SIZE[size].input,
        unit,
        aside,
        min,
        max,
        step,
        disabled,
        value: typeof value === "number" ? value : "",
        onChange: (e) => onChange?.(e.target.value === "" ? void 0 : Number(e.target.value))
      }
    ) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var DateField = ({
  label,
  description,
  value,
  onChange,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(
      Input,
      {
        type: "date",
        className: SIZE[size].input,
        disabled,
        value: typeof value === "string" ? value : "",
        onChange: (e) => onChange?.(e.target.value)
      }
    ) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var FileField = ({
  label,
  description,
  value,
  onChange,
  accept,
  maxBytes,
  multiple,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => {
  const files = Array.isArray(value) ? value : [];
  return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
      /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(FileDrop, { accept, maxBytes, multiple, disabled, onFiles: (picked) => onChange?.(picked) }) }),
      files.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: files.map((f) => f.name).join(", ") }),
      description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
      /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
    ] })
  ] });
};
var CustomField = ({
  label,
  description,
  value,
  onChange,
  render,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(CustomSlot, { render, value, onChange, disabled }) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
var CustomSlot = ({ render, value, onChange, disabled, id }) => /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: render?.({ id, value, onChange: (v) => onChange?.(v), disabled }) });
var IconField = ({
  label,
  description,
  value,
  onChange,
  labelPosition = "side",
  size = "md",
  labelClassName,
  badge,
  className,
  disabled
}) => /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses(labelPosition, size, className), children: [
  /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
  /* @__PURE__ */ jsxRuntime.jsxs("div", { className: inputWrapper(labelPosition, size), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsx(IconInput, { value, onChange }) }),
    description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
    /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
  ] })
] });
function repeatedKeys(rows) {
  const seen = /* @__PURE__ */ new Set();
  const out = /* @__PURE__ */ new Set();
  rows.forEach((r, i) => {
    const k = r.key.trim();
    if (!k) return;
    if (seen.has(k)) out.add(i);
    seen.add(k);
  });
  return out;
}
function uniqueKeys(value) {
  const rows = Array.isArray(value) ? value : [];
  const [first] = [...repeatedKeys(rows)];
  return first === void 0 ? true : `${rows[first].key.trim()} is set twice \u2014 one value per key.`;
}
function KeyTag({ children, tone }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: ui.cn(
        "pointer-events-none absolute top-1/2 right-7 -translate-y-1/2 rounded-sm px-1 text-xs leading-4",
        tone === "warning" ? "bg-warning/15 text-foreground" : "bg-muted text-muted-foreground"
      ),
      children
    }
  );
}
var KeyValueField = ({
  label,
  description,
  value,
  onChange,
  options = [],
  strictKeys = false,
  size = "md",
  labelClassName,
  badge,
  className,
  disabled,
  keyPlaceholder = "Key",
  valuePlaceholder = "Value",
  addLabel = "Add",
  emptyLabel = "None yet."
}) => {
  const listId = React2__namespace.useId();
  const rows = Array.isArray(value) ? value : [];
  const set = (i, patch) => onChange?.(rows.map((r, j) => j === i ? { ...r, ...patch } : r));
  const remove = (i) => onChange?.(rows.filter((_, j) => j !== i));
  const append = (key = "") => onChange?.([...rows, { key, value: "" }]);
  const known = new Map(options.map((o) => [o.value, o]));
  const used = new Set(rows.map((r) => r.key.trim()));
  const free = options.filter((o) => !used.has(o.value) && !o.disabled);
  const repeated = repeatedKeys(rows);
  const keyCell = (row, i) => {
    const k = row.key.trim();
    const name = `${keyPlaceholder} ${i + 1}`;
    if (strictKeys && (known.has(k) || k === "")) {
      return /* @__PURE__ */ jsxRuntime.jsxs(Select, { value: k, onValueChange: (next) => set(i, { key: next }), disabled, children: [
        /* @__PURE__ */ jsxRuntime.jsx(SelectTrigger, { "aria-label": name, "aria-invalid": repeated.has(i) || void 0, className: ui.cn(SIZE[size].select, "w-full font-mono"), children: /* @__PURE__ */ jsxRuntime.jsx(SelectValue, { placeholder: keyPlaceholder }) }),
        /* @__PURE__ */ jsxRuntime.jsx(SelectContent, { children: options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: o.value, disabled: o.disabled || o.value !== k && used.has(o.value), children: o.label }, o.value)) })
      ] });
    }
    const tag = !k || options.length === 0 || known.has(k) ? null : strictKeys ? "not in the model" : "new";
    return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "relative block", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        Input,
        {
          className: ui.cn(SIZE[size].input, "w-full font-mono", tag && "pr-28"),
          placeholder: keyPlaceholder,
          "aria-label": name,
          "aria-invalid": repeated.has(i) || void 0,
          disabled,
          readOnly: strictKeys,
          list: !strictKeys && options.length ? listId : void 0,
          autoComplete: options.length ? "off" : void 0,
          value: row.key,
          onChange: (e) => set(i, { key: e.target.value })
        }
      ),
      tag && /* @__PURE__ */ jsxRuntime.jsx(KeyTag, { tone: strictKeys ? "muted" : "warning", children: tag })
    ] });
  };
  const addButton = /* @__PURE__ */ jsxRuntime.jsxs(ui.Button, { type: "button", variant: "outline", size: "sm", disabled: disabled || strictKeys && free.length === 0, children: [
    /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Plus, {}),
    addLabel
  ] });
  return /* @__PURE__ */ jsxRuntime.jsxs(FormItem, { className: itemClasses("top", size, className), children: [
    /* @__PURE__ */ jsxRuntime.jsx(FieldLabel, { label, badge, size, disabled, className: labelClassName }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: SIZE[size].stack, children: [
      /* @__PURE__ */ jsxRuntime.jsx(FormControl, { children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: SIZE[size].stack, children: [
        rows.length === 0 && /* @__PURE__ */ jsxRuntime.jsx("p", { className: ui.cn(SIZE[size].desc, "text-muted-foreground"), children: emptyLabel }),
        rows.map((row, i) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("flex items-center", SIZE[size].sideGap), children: [
            /* @__PURE__ */ jsxRuntime.jsx("div", { className: "min-w-0 flex-1", children: keyCell(row, i) }),
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                className: ui.cn(SIZE[size].input, "min-w-0 flex-1"),
                placeholder: known.get(row.key.trim())?.description ?? valuePlaceholder,
                "aria-label": `${valuePlaceholder} ${i + 1}`,
                disabled,
                value: row.value,
                onChange: (e) => set(i, { value: e.target.value })
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              ui.Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon-sm",
                "aria-label": `Remove ${row.key || `row ${i + 1}`}`,
                disabled,
                onClick: () => remove(i),
                children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, {})
              }
            )
          ] }),
          repeated.has(i) && /* @__PURE__ */ jsxRuntime.jsxs("p", { role: "alert", className: ui.cn(SIZE[size].desc, "text-destructive"), children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-mono", children: row.key.trim() }),
            " is already set above \u2014 one value per key."
          ] })
        ] }, i)),
        !strictKeys && options.length > 0 && /* @__PURE__ */ jsxRuntime.jsx("datalist", { id: listId, children: free.map((o) => /* @__PURE__ */ jsxRuntime.jsx("option", { value: o.value }, o.value)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { children: options.length === 0 ? /* @__PURE__ */ jsxRuntime.jsxs(ui.Button, { type: "button", variant: "outline", size: "sm", disabled: disabled || strictKeys, onClick: () => append(), children: [
        /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Plus, {}),
        addLabel
      ] }) : /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenu, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenuTrigger, { asChild: true, children: addButton }),
        /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenuContent, { align: "start", className: "min-w-56", children: [
          free.map((o) => /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenuItem, { onSelect: () => append(o.value), className: "font-mono", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex-1", children: o.label }),
            o.description && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-muted-foreground font-sans text-xs", children: o.description })
          ] }, o.value)),
          !strictKeys && /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
            free.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenuSeparator, {}),
            /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenuItem, { onSelect: () => append(), children: "A key of your own" })
          ] })
        ] })
      ] }) }),
      description && /* @__PURE__ */ jsxRuntime.jsx(FormDescription, { className: SIZE[size].desc, children: description }),
      /* @__PURE__ */ jsxRuntime.jsx(FormMessage, { className: SIZE[size].desc })
    ] })
  ] });
};
function humanize(name) {
  return name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim();
}
function withUniqueKeys(rules) {
  const own = rules?.validate;
  const validate = typeof own === "function" ? { own, uniqueKeys } : { ...own ?? {}, uniqueKeys };
  return { ...rules, validate };
}
function renderField(field, parentName, control, labelPosition, size) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    FieldController,
    {
      control,
      name: `${parentName}.${field.name}`,
      defaultValue: field.defaultValue,
      rules: field.type === "keyvalue" ? withUniqueKeys(field.rules) : field.rules,
      render: ({ field: rhf }) => /* @__PURE__ */ jsxRuntime.jsx(FieldView, { field, rhf, labelPosition, size })
    },
    field.name
  );
}
var FieldChangeContext = React2__namespace.createContext(void 0);
function FieldView({
  field,
  rhf,
  labelPosition,
  size
}) {
  const notify = React2__namespace.useContext(FieldChangeContext);
  const common = {
    label: field.label ?? humanize(field.name),
    description: field.description,
    options: field.options,
    disabled: field.disabled,
    min: field.min,
    max: field.max,
    step: field.step,
    presetColors: field.presetColors,
    defaultValue: field.defaultValue,
    rows: field.rows,
    control: field.control,
    orientation: field.orientation,
    boxed: field.boxed,
    labelClassName: ui.cn(field.labelClassName, field.hideLabel && "sr-only"),
    badge: field.badge,
    unit: field.unit,
    aside: field.aside,
    autoFocus: field.autoFocus,
    autoComplete: field.autoComplete,
    labelPosition,
    size,
    value: rhf.value,
    onChange: (value) => {
      rhf.onChange(value);
      notify?.(field.name, value);
    }
  };
  switch (field.type) {
    case "password":
      return /* @__PURE__ */ jsxRuntime.jsx(
        PasswordField,
        {
          ...common,
          placeholder: field.placeholder
        }
      );
    case "boolean":
      return /* @__PURE__ */ jsxRuntime.jsx(BooleanField, { ...common });
    case "radio":
      return /* @__PURE__ */ jsxRuntime.jsx(RadioField, { ...common });
    case "checkbox":
      return /* @__PURE__ */ jsxRuntime.jsx(CheckboxGroupField, { ...common });
    case "color":
      return /* @__PURE__ */ jsxRuntime.jsx(ColorField, { ...common });
    case "number":
      return /* @__PURE__ */ jsxRuntime.jsx(NumberField, { ...common });
    case "select":
      return /* @__PURE__ */ jsxRuntime.jsx(
        SelectField,
        {
          ...common,
          ...field.placeholder ? { placeholder: field.placeholder } : {}
        }
      );
    case "icon":
      return /* @__PURE__ */ jsxRuntime.jsx(IconField, { ...common });
    case "date":
      return /* @__PURE__ */ jsxRuntime.jsx(DateField, { ...common });
    case "file":
      return /* @__PURE__ */ jsxRuntime.jsx(FileField, { ...common, accept: field.accept, maxBytes: field.maxBytes, multiple: field.multiple });
    case "custom":
      return /* @__PURE__ */ jsxRuntime.jsx(CustomField, { ...common, render: field.render });
    case "keyvalue":
      return /* @__PURE__ */ jsxRuntime.jsx(
        KeyValueField,
        {
          ...common,
          strictKeys: field.strictKeys,
          keyPlaceholder: field.keyPlaceholder,
          valuePlaceholder: field.valuePlaceholder,
          addLabel: field.addLabel,
          emptyLabel: field.emptyLabel
        }
      );
    case "textarea":
      return /* @__PURE__ */ jsxRuntime.jsx(
        TextareaField,
        {
          ...common,
          placeholder: field.placeholder
        }
      );
    case "text":
    default:
      return /* @__PURE__ */ jsxRuntime.jsx(
        InputField,
        {
          ...common,
          placeholder: field.placeholder
        }
      );
  }
}
function renderGrid(fields, parentName, control, labelPosition, size, columns, key, fit = "viewport") {
  const customCols = columns !== 2;
  if (fit === "container") {
    return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "@container", children: /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: ui.cn(
          "grid grid-cols-1",
          SIZE[size].gap,
          columns > 1 && "@min-[280px]:grid-cols-2 @min-[280px]:[&>*:last-child:nth-child(odd)]:col-span-2"
        ),
        children: fields.map((f) => /* @__PURE__ */ jsxRuntime.jsx("div", { className: f.className, children: renderField(f, parentName, control, labelPosition, size) }, f.name))
      }
    ) }, key);
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: ui.cn(
        "grid grid-cols-1",
        SIZE[size].gap,
        customCols ? "md:[grid-template-columns:repeat(var(--ff-cols),minmax(0,1fr))]" : "md:grid-cols-2"
      ),
      style: customCols ? { "--ff-cols": columns } : void 0,
      children: fields.map((f) => {
        const span = f.colSpan && f.colSpan > 1 ? f.colSpan : void 0;
        return /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: ui.cn(
              span && "md:[grid-column:span_var(--ff-span)/span_var(--ff-span)]",
              f.className
            ),
            style: span ? { "--ff-span": span } : void 0,
            children: renderField(f, parentName, control, labelPosition, size)
          },
          f.name
        );
      })
    },
    key
  );
}
function renderRows(fields, rowConfig, parentName, control, labelPosition, size, columns, fit = "viewport") {
  if (!rowConfig || rowConfig.length === 0) {
    return renderGrid(fields, parentName, control, labelPosition, size, columns, void 0, fit);
  }
  const used = new Set(rowConfig.flatMap((r) => r.fields));
  const unassigned = fields.filter((f) => !used.has(f.name));
  const byName = new Map(fields.map((f) => [f.name, f]));
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: SIZE[size].section, children: [
    rowConfig.map((row) => {
      const rowFields = row.fields.map((n) => byName.get(n)).filter((f) => !!f);
      if (rowFields.length === 0) return null;
      return renderGrid(
        rowFields,
        parentName,
        control,
        labelPosition,
        size,
        columns,
        row.id,
        fit
      );
    }),
    unassigned.length > 0 && renderGrid(
      unassigned,
      parentName,
      control,
      labelPosition,
      size,
      columns,
      "_unassigned",
      fit
    )
  ] });
}
var ObjectField = ({
  control,
  name,
  fields,
  rowConfig,
  groupConfig,
  labelPosition = "side",
  size = "md",
  columns = 2,
  fit = "viewport",
  groupAs = "accordion",
  onFieldChange
}) => {
  const grouped = fields.reduce((acc, f) => {
    const key = f.group ?? "_ungrouped";
    (acc[key] ??= []).push(f);
    return acc;
  }, {});
  const ungrouped = grouped["_ungrouped"] ?? [];
  delete grouped["_ungrouped"];
  const groupedEntries = Object.entries(grouped);
  const groupConfigById = new Map(
    (groupConfig ?? []).map((g) => [g.id, g])
  );
  return /* @__PURE__ */ jsxRuntime.jsx(FieldChangeContext.Provider, { value: onFieldChange, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn(SIZE[size].outer, fit === "container" && "w-full min-w-0"), children: [
    ungrouped.length > 0 && /* @__PURE__ */ jsxRuntime.jsx("div", { className: SIZE[size].section, children: renderRows(
      ungrouped,
      rowConfig,
      name,
      control,
      labelPosition,
      size,
      columns,
      fit
    ) }),
    groupedEntries.length > 0 && groupAs === "section" && /* @__PURE__ */ jsxRuntime.jsx("div", { className: SIZE[size].section, children: groupedEntries.map(([group, gFields]) => /* @__PURE__ */ jsxRuntime.jsxs("section", { className: SIZE[size].stack, children: [
      /* @__PURE__ */ jsxRuntime.jsx(ui.Eyebrow, { children: groupConfigById.get(group)?.label ?? humanize(group) }),
      renderRows(gFields, rowConfig, name, control, labelPosition, size, columns, fit)
    ] }, group)) }),
    groupedEntries.length > 0 && groupAs === "accordion" && /* @__PURE__ */ jsxRuntime.jsx(
      ui.Accordion,
      {
        type: "multiple",
        defaultValue: groupedEntries.map(([k]) => k),
        className: "w-full",
        children: groupedEntries.map(([group, gFields]) => {
          const gc = groupConfigById.get(group);
          return /* @__PURE__ */ jsxRuntime.jsxs(ui.AccordionItem, { value: group, className: "border-b", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              ui.AccordionTrigger,
              {
                className: ui.cn(
                  "font-semibold uppercase tracking-wide text-muted-foreground hover:no-underline",
                  SIZE[size].trigger
                ),
                children: /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-2", children: [
                  gc?.label ?? humanize(group),
                  (gc?.showCount ?? true) && /* @__PURE__ */ jsxRuntime.jsx(
                    ui.Badge,
                    {
                      variant: "secondary",
                      className: "px-1.5 py-0 text-base font-normal tabular-nums",
                      children: gFields.length
                    }
                  ),
                  gc?.badges?.map((b, i) => /* @__PURE__ */ jsxRuntime.jsx(StatusPill, { badge: b }, i))
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(ui.AccordionContent, { className: "pb-3 pt-1", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: SIZE[size].section, children: renderRows(
              gFields,
              rowConfig,
              name,
              control,
              labelPosition,
              size,
              columns,
              fit
            ) }) })
          ] }, group);
        })
      }
    )
  ] }) });
};
var FormField = Object.assign(FieldController, {
  ObjectField,
  Input: InputField,
  Password: PasswordField,
  Textarea: TextareaField,
  Boolean: BooleanField,
  Radio: RadioField,
  CheckboxGroup: CheckboxGroupField,
  Color: ColorField,
  Number: NumberField,
  Select: SelectField,
  Icon: IconField,
  KeyValue: KeyValueField,
  Date: DateField,
  File: FileField,
  Custom: CustomField
});
function SettingsPanel({
  form,
  title,
  className,
  contentClassName,
  children,
  ...objectField
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(ui.Card, { className, children: /* @__PURE__ */ jsxRuntime.jsxs(
    ui.CardContent,
    {
      className: ui.cn("max-h-[80vh] overflow-y-auto p-4", contentClassName),
      children: [
        title && /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "mb-3 text-base font-semibold uppercase tracking-wide text-muted-foreground", children: title }),
        /* @__PURE__ */ jsxRuntime.jsxs(Form, { ...form, children: [
          /* @__PURE__ */ jsxRuntime.jsx(ObjectField, { control: form.control, ...objectField }),
          children
        ] })
      ]
    }
  ) });
}
var PaletteSlotPicker = ({
  slots,
  value,
  onChange,
  layout = "row",
  label = "Colour"
}) => {
  const refs = React2__namespace.useRef([]);
  const focusAt = slots.findIndex((s) => s.value === value);
  const onKeyDown = (e, i) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (step === void 0) return;
    e.preventDefault();
    const next = (i + step + slots.length) % slots.length;
    refs.current[next]?.focus();
    onChange?.(slots[next].value);
  };
  return /* @__PURE__ */ jsxRuntime.jsx("div", { role: "radiogroup", "aria-label": label, className: ui.cn("flex", layout === "row" ? "items-center gap-1" : "flex-col gap-0.5"), children: slots.map((slot, i) => {
    const on = slot.value === value;
    const common = {
      ref: (el) => {
        refs.current[i] = el;
      },
      type: "button",
      role: "radio",
      "aria-checked": on,
      "aria-label": slot.note ? `${slot.label}, ${slot.note}` : slot.label,
      tabIndex: on || focusAt < 0 && i === 0 ? 0 : -1,
      onClick: () => onChange?.(slot.value),
      onKeyDown: (e) => onKeyDown(e, i)
    };
    const dot = (size) => /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        "aria-hidden": "true",
        className: ui.cn(
          "shrink-0 rounded-full",
          size,
          on && "ring-2 ring-primary ring-offset-2 ring-offset-popover",
          slot.dimmed && !on && "opacity-55"
        ),
        style: { background: slot.color }
      }
    );
    if (layout === "row") {
      return /* @__PURE__ */ jsxRuntime.jsx(
        "button",
        {
          ...common,
          title: slot.note ?? slot.label,
          className: "flex size-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          children: dot("size-5")
        },
        slot.value
      );
    }
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        ...common,
        className: ui.cn(
          "flex h-8 items-center gap-2.5 rounded-control px-2 text-left",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          on ? "bg-accent font-semibold" : "hover:bg-accent/60"
        ),
        children: [
          dot("size-4"),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("flex-1 truncate", !slot.note && "text-muted-foreground"), children: slot.note ?? "free" }),
          on ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { "aria-hidden": "true", className: "size-3.5 shrink-0" }) : null
        ]
      },
      slot.value
    );
  }) });
};
var TagsInput = ({
  id: given,
  value,
  onChange,
  suggestions = [],
  pattern,
  patternHint = "Not a tag",
  max,
  placeholder = "Add a tag",
  disabled = false,
  className
}) => {
  const generated = React2__namespace.useId();
  const id = given ?? generated;
  const [text, setText] = React2__namespace.useState("");
  const [refused, setRefused] = React2__namespace.useState(null);
  const full = max != null && value.length >= max;
  const add = (raw) => {
    const tag = raw.trim();
    if (!tag || value.includes(tag)) {
      setText("");
      return;
    }
    if (pattern && !pattern.test(tag)) {
      setRefused(`${patternHint}: ${tag}`);
      return;
    }
    setRefused(null);
    setText("");
    onChange([...value, tag]);
  };
  const remove = (tag) => onChange(value.filter((t) => t !== tag));
  const typed = text.trim().toLowerCase();
  const offered = suggestions.filter((s) => !value.includes(s.tag) && (!typed || s.tag.includes(typed)));
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("flex flex-col gap-1.5", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: ui.cn(
          "flex min-h-control-md flex-wrap items-center gap-1 rounded-control border bg-background px-1.5 py-1",
          "focus-within:ring-2 focus-within:ring-ring",
          disabled && "opacity-50"
        ),
        children: [
          value.map((tag) => /* @__PURE__ */ jsxRuntime.jsxs(ui.Badge, { variant: "outline", size: "xs", className: "gap-1 pr-0.5 font-normal", children: [
            /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Tag, { "aria-hidden": "true", className: "size-3 text-muted-foreground" }),
            tag,
            /* @__PURE__ */ jsxRuntime.jsx(
              "button",
              {
                type: "button",
                "aria-label": `Remove ${tag}`,
                disabled,
                onClick: () => remove(tag),
                className: "inline-flex size-4 items-center justify-center rounded-control text-muted-foreground hover:bg-muted hover:text-foreground",
                children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { "aria-hidden": "true", className: "size-3" })
              }
            )
          ] }, tag)),
          /* @__PURE__ */ jsxRuntime.jsx(
            "input",
            {
              id,
              type: "text",
              value: text,
              disabled: disabled || full,
              placeholder: full ? `At most ${max}` : placeholder,
              "aria-invalid": refused ? true : void 0,
              onChange: (e) => {
                setRefused(null);
                setText(e.target.value);
              },
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  add(text);
                } else if (e.key === "Backspace" && !text && value.length) {
                  remove(value[value.length - 1]);
                }
              },
              onBlur: () => text.trim() && add(text),
              className: "min-w-24 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground"
            }
          )
        ]
      }
    ),
    refused ? /* @__PURE__ */ jsxRuntime.jsx("span", { role: "alert", className: "text-sm text-destructive", children: refused }) : null,
    offered.length && !full && !disabled ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { children: "In use:" }),
      offered.map((s) => /* @__PURE__ */ jsxRuntime.jsxs(
        "button",
        {
          type: "button",
          onClick: () => add(s.tag),
          className: "inline-flex h-control-xs items-center gap-1 rounded-control border px-1.5 text-foreground hover:bg-muted",
          children: [
            s.tag,
            s.count != null ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-muted-foreground", children: s.count }) : null
          ]
        },
        s.tag
      ))
    ] }) : null
  ] });
};
var OP_LABELS = {
  eq: "=",
  ne: "\u2260",
  lt: "<",
  lte: "\u2264",
  gt: ">",
  gte: "\u2265",
  in: "in",
  contains: "contains"
};
var isGroup = (c) => "all" in c || "any" in c;
var childrenOf = (g) => "all" in g ? g.all : g.any;
var regroup = (g, children) => "all" in g ? { all: children } : { any: children };
var leafCount = (c) => isGroup(c) ? childrenOf(c).reduce((n, one) => n + leafCount(one), 0) : 1;
function numbered(root) {
  const filters = /* @__PURE__ */ new Map();
  const groups = /* @__PURE__ */ new Map();
  const walk = (c, path) => {
    if (!isGroup(c)) {
      filters.set(path.join("."), filters.size + 1);
      return;
    }
    if (path.length) groups.set(path.join("."), groups.size + 1);
    childrenOf(c).forEach((one, i) => walk(one, [...path, i]));
  };
  walk(root, []);
  return { filters, groups };
}
function shown(value) {
  if (Array.isArray(value)) return value.map(String).join(", ");
  return value === void 0 || value === null ? "" : String(value);
}
function parsed(text, op, kind) {
  const one = (part) => {
    const trimmed = part.trim();
    return kind === "number" && trimmed !== "" && !Number.isNaN(Number(trimmed)) ? Number(trimmed) : trimmed;
  };
  return op === "in" ? text.split(",").map(one).filter((v) => v !== "") : one(text);
}
function carried(value, from, to) {
  if (to === "in" && from !== "in") return value === "" || value === void 0 ? [] : [value];
  if (from === "in" && to !== "in") return Array.isArray(value) ? value[0] ?? "" : value;
  return value;
}
function ValueInput({
  value,
  op,
  kind,
  label,
  disabled,
  onChange
}) {
  const [text, setText] = React2__namespace.useState(() => shown(value));
  if (kind === "boolean" && op !== "in") {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      Select,
      {
        value: value === true ? "true" : value === false ? "false" : "",
        onValueChange: (v) => onChange(v === "true"),
        disabled,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(SelectTrigger, { triggerSize: "sm", "aria-label": label, className: "w-[200px]", children: /* @__PURE__ */ jsxRuntime.jsx(SelectValue, { placeholder: "Pick one" }) }),
          /* @__PURE__ */ jsxRuntime.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: "true", children: "true" }),
            /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: "false", children: "false" })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    Input,
    {
      inputSize: "sm",
      "aria-label": label,
      className: "w-[200px]",
      value: text,
      disabled,
      placeholder: op === "in" ? "a, b, c" : "value",
      inputMode: kind === "number" && op !== "in" ? "decimal" : void 0,
      onChange: (event) => {
        setText(event.target.value);
        onChange(parsed(event.target.value, op, kind));
      }
    }
  );
}
function RemoveButton({ label, disabled, onClick }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.Button,
    {
      type: "button",
      variant: "ghost",
      size: "icon-sm",
      "aria-label": label,
      title: label,
      disabled,
      onClick,
      children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, {})
    }
  );
}
function ConditionBuilder({
  value,
  onChange,
  properties,
  label,
  errors = {},
  maxDepth = 3,
  maxLeaves = 20,
  disabled,
  className
}) {
  const root = value === null ? { all: [] } : isGroup(value) ? value : { all: [value] };
  const full = leafCount(root) >= maxLeaves;
  const byName = new Map(properties.map((p) => [p.name, p]));
  const numbers = numbered(root);
  const fresh = () => {
    const first = properties[0];
    return {
      property: first?.name ?? "",
      op: first?.ops[0] ?? "eq",
      value: ""
    };
  };
  const renderGroup = (group, path, replace) => {
    const depth = path.length + 1;
    const children = childrenOf(group);
    const name = depth === 1 ? label : `group ${numbers.groups.get(path.join("."))}`;
    const set = (next) => replace(next.length ? regroup(group, next) : null);
    const at = (i) => (next) => set(next === null ? children.filter((_, j) => j !== i) : children.map((one, j) => j === i ? next : one));
    const every = "all" in group;
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        role: "group",
        "aria-label": name,
        className: "flex flex-col gap-1.5 rounded-control border border-l-2 border-border border-l-primary bg-card py-2 pl-3 pr-2.5",
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              ui.SegmentedControl,
              {
                size: "xs",
                "aria-label": `${name}: match`,
                value: every ? "all" : "any",
                readOnly: disabled,
                onValueChange: (match) => replace(match === "all" ? { all: children } : { any: children }),
                options: [
                  { value: "all", label: "All" },
                  { value: "any", label: "Any" }
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-muted-foreground", children: every ? "every condition below holds" : "at least one holds" }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "grow" }),
            /* @__PURE__ */ jsxRuntime.jsx(RemoveButton, { label: `Remove ${name}`, disabled, onClick: () => replace(null) })
          ] }),
          children.map(
            (child, i) => isGroup(child) ? /* @__PURE__ */ jsxRuntime.jsx(React2__namespace.Fragment, { children: renderGroup(child, [...path, i], at(i)) }, i) : /* @__PURE__ */ jsxRuntime.jsx(React2__namespace.Fragment, { children: renderFilter(child, [...path, i], at(i)) }, i)
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              ui.Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                disabled: disabled || full,
                onClick: () => set([...children, fresh()]),
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Plus, {}),
                  " Add a condition"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              ui.Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                disabled: disabled || full || depth >= maxDepth,
                onClick: () => set([...children, { all: [fresh()] }]),
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Plus, {}),
                  " Add a group"
                ]
              }
            )
          ] })
        ]
      }
    );
  };
  const renderFilter = (filter, path, replace) => {
    const n = numbers.filters.get(path.join("."));
    const property = byName.get(filter.property);
    const ops = property?.ops.includes(filter.op) ? property.ops : [filter.op, ...property?.ops ?? []];
    const error = errors[path.join(".")];
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: ui.cn(
          "flex flex-wrap items-center gap-2 rounded-control border px-1.5 py-1",
          error ? "border-destructive" : "border-transparent"
        ),
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs(
            Select,
            {
              value: filter.property,
              disabled,
              onValueChange: (name) => {
                const next = byName.get(name);
                const op = next && !next.ops.includes(filter.op) ? next.ops[0] ?? filter.op : filter.op;
                replace({ property: name, op, value: op === "in" ? [] : "" });
              },
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  SelectTrigger,
                  {
                    triggerSize: "sm",
                    "aria-label": `condition ${n} property: ${filter.property}`,
                    className: "w-[140px]",
                    children: /* @__PURE__ */ jsxRuntime.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsxs(SelectContent, { children: [
                  !property && /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: filter.property, children: filter.property }),
                  properties.map((p) => /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: p.name, children: p.name }, p.name))
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs(
            Select,
            {
              value: filter.op,
              disabled,
              onValueChange: (op) => replace({
                ...filter,
                op,
                value: carried(filter.value, filter.op, op)
              }),
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  SelectTrigger,
                  {
                    triggerSize: "sm",
                    "aria-label": `condition ${n} operator: ${OP_LABELS[filter.op]}`,
                    className: "w-[90px]",
                    children: /* @__PURE__ */ jsxRuntime.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsx(SelectContent, { children: ops.map((op) => /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: op, children: OP_LABELS[op] }, op)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            ValueInput,
            {
              value: filter.value,
              op: filter.op,
              kind: property?.kind,
              label: `condition ${n} value`,
              disabled,
              onChange: (next) => replace({ ...filter, value: next })
            },
            `${filter.property}:${filter.op}`
          ),
          /* @__PURE__ */ jsxRuntime.jsx(RemoveButton, { label: `Remove condition ${n}`, disabled, onClick: () => replace(null) }),
          error && /* @__PURE__ */ jsxRuntime.jsx("span", { role: "alert", className: "text-sm text-destructive", children: error })
        ]
      }
    );
  };
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: ui.cn("flex flex-col", className), children: renderGroup(root, [], (next) => onChange(next)) });
}
var RadioCardGroup = React2__namespace.forwardRef(({ className, columns, style, ...props }, ref) => {
  return /* @__PURE__ */ jsxRuntime.jsx(
    RadioGroupPrimitive__namespace.Root,
    {
      ref,
      className: ui.cn(
        "grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-3",
        className
      ),
      style: columns ? { ...style, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : style,
      ...props
    }
  );
});
RadioCardGroup.displayName = "RadioCardGroup";
var RadioCardGroupItem = React2__namespace.forwardRef(({ className, title, description, ...props }, ref) => {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    RadioGroupPrimitive__namespace.Item,
    {
      ref,
      className: ui.cn(
        "group flex flex-col items-start gap-1.5 rounded-lg border border-input bg-card p-3 text-left text-sm ring-offset-background transition-colors hover:bg-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=checked]:border-primary data-[state=checked]:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-card",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-2 font-semibold text-foreground", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "span",
            {
              "aria-hidden": true,
              className: "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-muted-foreground/60 group-data-[state=checked]:border-primary",
              children: /* @__PURE__ */ jsxRuntime.jsx(RadioGroupPrimitive__namespace.Indicator, { className: "flex items-center justify-center", children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Circle, { className: "h-2.5 w-2.5 fill-primary text-primary" }) })
            }
          ),
          title
        ] }),
        description ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs font-normal leading-snug text-muted-foreground", children: description }) : null
      ]
    }
  );
});
RadioCardGroupItem.displayName = "RadioCardGroupItem";
function FieldSet({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "fieldset",
    {
      "data-slot": "field-set",
      className: ui.cn(
        "flex flex-col gap-6",
        "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      ),
      ...props
    }
  );
}
function FieldLegend({
  className,
  variant = "legend",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "legend",
    {
      "data-slot": "field-legend",
      "data-variant": variant,
      className: ui.cn(
        "mb-3 font-medium",
        "data-[variant=legend]:text-base",
        className
      ),
      ...props
    }
  );
}
function FieldGroup({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-slot": "field-group",
      className: ui.cn(
        "group/field-group @container/field-group flex w-full flex-col gap-4 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-3",
        className
      ),
      ...props
    }
  );
}
var fieldVariants = classVarianceAuthority.cva(
  "group/field data-[invalid=true]:text-destructive flex w-full gap-1.5",
  {
    variants: {
      orientation: {
        vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
        horizontal: [
          "flex-row items-center",
          "[&>[data-slot=field-label]]:flex-auto",
          "has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px has-[>[data-slot=field-content]]:items-start"
        ],
        responsive: [
          "@md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>*]:w-auto flex-col [&>*]:w-full [&>.sr-only]:w-auto",
          "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
          "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
        ]
      }
    },
    defaultVariants: {
      orientation: "vertical"
    }
  }
);
function Field({
  className,
  orientation = "vertical",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role: "group",
      "data-slot": "field",
      "data-orientation": orientation,
      className: ui.cn(fieldVariants({ orientation }), className),
      ...props
    }
  );
}
function FieldContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-slot": "field-content",
      className: ui.cn(
        "group/field-content flex flex-1 flex-col gap-1.5 leading-snug",
        className
      ),
      ...props
    }
  );
}
function FieldLabel2({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    Label,
    {
      "data-slot": "field-label",
      className: ui.cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>[data-slot=field]]:p-4",
        "has-data-[state=checked]:bg-primary/5 has-data-[state=checked]:border-primary dark:has-data-[state=checked]:bg-primary/10",
        className
      ),
      ...props
    }
  );
}
function FieldTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-slot": "field-label",
      className: ui.cn(
        "flex w-fit items-center gap-2 font-medium leading-snug group-data-[disabled=true]/field:opacity-50",
        className
      ),
      ...props
    }
  );
}
function FieldDescription({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "p",
    {
      "data-slot": "field-description",
      className: ui.cn(
        "text-muted-foreground/80 text-xs font-normal leading-normal group-has-[[data-orientation=horizontal]]/field:text-balance",
        "[[data-variant=legend]+&]:-mt-1",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      ),
      ...props
    }
  );
}
function FieldSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      "data-slot": "field-separator",
      "data-content": !!children,
      className: ui.cn(
        "relative -my-2 h-5 group-data-[variant=outline]/field-group:-mb-2",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(ui.Separator, { className: "absolute inset-0 top-1/2" }),
        children && /* @__PURE__ */ jsxRuntime.jsx(
          "span",
          {
            className: "bg-background text-muted-foreground relative mx-auto block w-fit px-2",
            "data-slot": "field-separator-content",
            children
          }
        )
      ]
    }
  );
}
function FieldError({
  className,
  children,
  errors,
  ...props
}) {
  const content = React2.useMemo(() => {
    if (children) {
      return children;
    }
    if (!errors) {
      return null;
    }
    if (errors?.length === 1 && errors[0]?.message) {
      return errors[0].message;
    }
    return /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "ml-4 flex list-disc flex-col gap-1", children: errors.map(
      (error, index) => error?.message && /* @__PURE__ */ jsxRuntime.jsx("li", { children: error.message }, index)
    ) });
  }, [children, errors]);
  if (!content) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role: "alert",
      "data-slot": "field-error",
      className: ui.cn("text-destructive font-normal", className),
      ...props,
      children: content
    }
  );
}
var PARAM_SOURCES = ["literal", "argument", "binding"];
var ParamRow = React2__namespace.forwardRef(
  ({
    name,
    type,
    source,
    onSourceChange,
    value,
    onValueChange,
    note,
    invalid,
    disabled,
    className,
    children,
    ...props
  }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ref,
      "data-invalid": invalid || void 0,
      "data-disabled": disabled || void 0,
      className: ui.cn("flex items-start gap-3 py-1.5", className),
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "w-[118px] shrink-0 pt-1", children: [
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "truncate font-mono text-sm", children: name }),
          type != null ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "truncate text-sm text-muted-foreground", children: type }) : null
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
          children ?? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0", children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              Select,
              {
                value: source,
                onValueChange: (v) => onSourceChange?.(v),
                disabled,
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    SelectTrigger,
                    {
                      triggerSize: "sm",
                      "aria-label": `${name} source`,
                      className: "w-auto shrink-0 rounded-r-none border-r-0 text-sm text-muted-foreground",
                      children: /* @__PURE__ */ jsxRuntime.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(SelectContent, { children: PARAM_SOURCES.map((s) => /* @__PURE__ */ jsxRuntime.jsx(SelectItem, { value: s, children: s }, s)) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              Input,
              {
                inputSize: "sm",
                value,
                onChange: (e) => onValueChange?.(e.target.value),
                disabled,
                "aria-invalid": invalid || void 0,
                "aria-label": name,
                style: invalid ? { borderColor: "var(--color-destructive)" } : void 0,
                className: "min-w-0 flex-1 rounded-l-none font-mono"
              }
            )
          ] }),
          note != null ? /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              className: ui.cn(
                "text-sm",
                invalid ? "text-destructive" : "text-muted-foreground"
              ),
              children: note
            }
          ) : null
        ] })
      ]
    }
  )
);
ParamRow.displayName = "ParamRow";

Object.defineProperty(exports, "useForm", {
  enumerable: true,
  get: function () { return reactHookForm.useForm; }
});
exports.BooleanField = BooleanField;
exports.Checkbox = Checkbox;
exports.CheckboxGroupField = CheckboxGroupField;
exports.ColorField = ColorField;
exports.ColorSwatches = ColorSwatches;
exports.ConditionBuilder = ConditionBuilder;
exports.CustomField = CustomField;
exports.DateField = DateField;
exports.Field = Field;
exports.FieldContent = FieldContent;
exports.FieldDescription = FieldDescription;
exports.FieldError = FieldError;
exports.FieldGroup = FieldGroup;
exports.FieldLabel = FieldLabel2;
exports.FieldLegend = FieldLegend;
exports.FieldSeparator = FieldSeparator;
exports.FieldSet = FieldSet;
exports.FieldTitle = FieldTitle;
exports.FileDrop = FileDrop;
exports.FileField = FileField;
exports.Form = Form;
exports.FormControl = FormControl;
exports.FormDescription = FormDescription;
exports.FormField = FormField;
exports.FormItem = FormItem;
exports.FormLabel = FormLabel;
exports.FormMessage = FormMessage;
exports.IconField = IconField;
exports.IconGlyph = IconGlyph;
exports.IconInput = IconInput;
exports.Input = Input;
exports.InputField = InputField;
exports.InputGroup = InputGroup;
exports.InputGroupAddon = InputGroupAddon;
exports.InputGroupButton = InputGroupButton;
exports.InputGroupInput = InputGroupInput;
exports.InputGroupText = InputGroupText;
exports.InputGroupTextarea = InputGroupTextarea;
exports.KeyValueField = KeyValueField;
exports.Label = Label;
exports.NumberField = NumberField;
exports.ObjectField = ObjectField;
exports.PARAM_SOURCES = PARAM_SOURCES;
exports.PaletteSlotPicker = PaletteSlotPicker;
exports.ParamRow = ParamRow;
exports.PasswordField = PasswordField;
exports.PasswordInput = PasswordInput;
exports.RadioCardGroup = RadioCardGroup;
exports.RadioCardGroupItem = RadioCardGroupItem;
exports.RadioField = RadioField;
exports.RadioGroup = RadioGroup;
exports.RadioGroupItem = RadioGroupItem;
exports.Select = Select;
exports.SelectContent = SelectContent;
exports.SelectField = SelectField;
exports.SelectGroup = SelectGroup;
exports.SelectItem = SelectItem;
exports.SelectLabel = SelectLabel;
exports.SelectScrollDownButton = SelectScrollDownButton;
exports.SelectScrollUpButton = SelectScrollUpButton;
exports.SelectSeparator = SelectSeparator;
exports.SelectTrigger = SelectTrigger;
exports.SelectValue = SelectValue;
exports.SettingsPanel = SettingsPanel;
exports.Slider = Slider;
exports.SliderNumber = SliderNumber;
exports.Switch = Switch;
exports.TagsInput = TagsInput;
exports.Textarea = Textarea;
exports.TextareaField = TextareaField;
exports.uniqueKeys = uniqueKeys;
exports.useFormField = useFormField;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map