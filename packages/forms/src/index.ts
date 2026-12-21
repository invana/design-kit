// The generators are `FormField.Input`, `FormField.Select`, … (and each by its
// own name below); `Field` is the layout's — `Field`, `FieldLabel`, `FieldGroup`
// from `./components` — so a hand-built row and a generated one share a root.
export {
  FormField,
  ObjectField,
  InputField,
  PasswordField,
  TextareaField,
  SelectField,
  BooleanField,
  RadioField,
  CheckboxGroupField,
  ColorField,
  NumberField,
  IconField,
  KeyValueField,
  DateField,
  FileField,
  CustomField,
  uniqueKeys,
} from './form-field';

export type {
  BooleanControl,
  CustomFieldProps,
  FieldBadge,
  FieldOption,
  FieldConfig,
  FieldOrientation,
  FieldSize,
  GroupConfig,
  RowConfig,
  LabelPosition,
  ObjectFieldProps,
  ColorPreset,
  FieldType,
  KeyValueEntry,
} from './types';

export { SettingsPanel } from './settings-panel';
export type { SettingsPanelProps } from './settings-panel';

export { ColorSwatches } from './fields/color-swatches';
export { SliderNumber } from './fields/slider-number';
export { IconInput, IconGlyph, type IconInputProps, type IconOption } from './fields/icon-input';
export { PaletteSlotPicker, type PaletteSlot, type PaletteSlotPickerProps } from './fields/palette-slot-picker';
export { FileDrop, type FileDropProps } from './fields/file-drop';
export { TagsInput, type TagsInputProps, type TagSuggestion } from './fields/tags-input';
export {
  ConditionBuilder,
  type Condition,
  type ConditionBuilderProps,
  type ConditionFilter,
  type ConditionOp,
  type ConditionProperty,
} from './fields/condition-builder';

export * from './components';

/** The form hook the generators read from, so a consumer and the kit share one `react-hook-form`. */
export { useForm } from 'react-hook-form';

export type {
  Control,
  DefaultValues,
  FieldValues,
  Mode,
  SubmitHandler,
  UseFormReturn,
} from 'react-hook-form';
