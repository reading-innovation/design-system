export { tailwindConfig as getTailwindConfig } from "./tailwind.config";

// Components - Following Figma Design System
export {
  ActionBar,
  ActionBarGroup,
  ActionBarButton,
  ActionBarSeparator,
  AudioRecordButton,
  FeedbackLabel,
} from "./components/ActionBar/ActionBar";
export { Button } from "./components/Button/Button";
export { Badge } from "./components/Badge/Badge";
export { Chip, InputChip } from "./components/Chip/Chip";
export {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./components/Dialog/Dialog";
export { PageTab, ContentTab, SegmentedTab } from "./components/Tab/Tab";
export { Toast, ToastProvider, useToast } from "./components/Toast/Toast";
export { Tooltip } from "./components/Tooltip/Tooltip";
export { Icon } from "./components/Icon/Icon";
export { Timer } from "./components/Timer/Timer";
export { PasswordInput } from "./components/PasswordInput/PasswordInput";
export { TextFieldInput } from "./components/TextFieldInput/TextFieldInput";
export { DateInput } from "./components/DateInput/DateInput";
export { DatePicker } from "./components/DatePicker/DatePicker";
export { TimeInput } from "./components/TimeInput/TimeInput";
export { TimePicker } from "./components/TimePicker/TimePicker";
export { DropdownInput } from "./components/DropdownInput/DropdownInput";
export { RadioInput } from "./components/RadioInput/RadioInput";
export { CurrencyInput } from "./components/CurrencyInput/CurrencyInput";

// Component Props Types
export type {
  ActionBarProps,
  ActionBarGroupProps,
  ActionBarButtonProps,
  ActionBarSeparatorProps,
  AudioRecordButtonProps,
  FeedbackLabelProps,
} from "./components/ActionBar/ActionBar";
export type { ButtonProps } from "./components/Button/Button";
export type { BadgeProps } from "./components/Badge/Badge";
export type { ChipProps, InputChipProps } from "./components/Chip/Chip";
export type {
  DialogProps,
  DialogHeaderProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogFooterProps,
} from "./components/Dialog/Dialog";
export type {
  PageTabProps,
  ContentTabProps,
  SegmentedTabProps,
} from "./components/Tab/Tab";
export type { ToastProps, ToastProviderProps } from "./components/Toast/Toast";
export type { TooltipProps } from "./components/Tooltip/Tooltip";
export type { IconProps, IconName } from "./components/Icon/Icon";
export type { TimerProps } from "./components/Timer/Timer";
export type { PasswordInputProps } from "./components/PasswordInput/PasswordInput";
export type { TextFieldInputProps } from "./components/TextFieldInput/TextFieldInput";
export type { DateInputProps } from "./components/DateInput/DateInput";
export type { DatePickerProps } from "./components/DatePicker/DatePicker";
export type { TimeInputProps } from "./components/TimeInput/TimeInput";
export type { TimePickerProps } from "./components/TimePicker/TimePicker";
export type {
  DropdownInputProps,
  DropdownOption,
} from "./components/DropdownInput/DropdownInput";
export type {
  RadioInputProps,
  RadioOption,
} from "./components/RadioInput/RadioInput";
export type {
  CurrencyInputProps,
  CurrencyOption,
} from "./components/CurrencyInput/CurrencyInput";
export { cn } from "./utils/cn";

// Export design system tokens for use in other projects
export { colors } from "./styles/colors";
export { spacing, radius, sizing } from "./styles/spacing";
export { elevation } from "./styles/elevation";
export {
  fontFamilies,
  fontWeights,
  lineHeights,
  letterSpacing,
  typography,
  semanticTypography,
} from "./styles/typography";

// Export TypeScript types
export type { SpacingToken, RadiusToken, SizingToken } from "./styles/spacing";
export type { ElevationLevel } from "./styles/elevation";
export type { TypographyScale, SemanticTypography } from "./styles/typography";
