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
import type { InputStatus } from "@astryxdesign/core";

export type TextInputProps = {
  label: string;
  type?: TextInputType;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
};

function TextInput(
  props: TextInputProps & {
    name: string;
    value: string;
    onChange: (value: string) => void;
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
        <TextInputPrimitive
          id={inputId}
          label={props.label}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          isReadOnly={props.readOnly}
          isDisabled={props.disabled}
          status={status}
          type={props.type}
        />
      </div>
    </div>
  );
}

function FormTextInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue"> & {
    control: Control<TFieldValues>;
  } & TextInputProps,
) {
  return (
    <Controller
      name={props.name}
      control={props.control}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <TextInput
          {...field}
          label={props.label}
          autoFocus={props.autoFocus}
          type={props.type}
          error={fieldState.error?.message}
          disabled={props.disabled}
          readOnly={props.readOnly}
        />
      )}
    />
  );
}

export default FormTextInput;
