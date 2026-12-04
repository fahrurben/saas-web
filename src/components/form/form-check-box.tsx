import type { ChangeEvent, Ref } from "react";
import type {
  Control,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Controller } from "react-hook-form";
import {
  TextInput as TextInputPrimitive,
  type TextInputType,
} from "@astryxdesign/core/TextInput";
import { CheckboxInput, type InputStatus } from "@astryxdesign/core";

export type CheckBoxProps = {
  label: string;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
};

function CheckBox(
  props: CheckBoxProps & {
    name: string;
    value: boolean;
    onChange: (value: boolean) => void;
    onBlur: () => void;
    ref?: Ref<HTMLInputElement | HTMLTextAreaElement | null>;
  },
) {
  const inputId = `text-input-${props.name}`;
  const status: InputStatus | undefined = props.error
    ? { type: "error", message: props.error }
    : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5 mb-4">
      <div className="relative">
        <CheckboxInput
          id={inputId}
          label={props.label}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          isReadOnly={props.readOnly}
          isDisabled={props.disabled}
          status={status}
        />
      </div>
    </div>
  );
}

function FormCheckBox<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue"> & {
    control: Control<TFieldValues>;
  } & CheckBoxProps,
) {
  return (
    <Controller
      name={props.name}
      control={props.control}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <CheckBox
          {...field}
          label={props.label}
          autoFocus={props.autoFocus}
          error={fieldState.error?.message}
          disabled={props.disabled}
          readOnly={props.readOnly}
        />
      )}
    />
  );
}

export default FormCheckBox;
